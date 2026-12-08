import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { GatewayError, streamResponse } from "npm:@lovable.dev/ai-gateway";
import type {} from "../_shared/ai-gateway/models.d.ts";
import { authenticateCronRequest } from "../_shared/cron-auth.ts";

// Collects daily shrimp and fish prices from public web pages for AP, Telangana, Tamil Nadu and Odisha.
// Only prices printed on a dated source page are saved; nothing is estimated.

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const REGIONS: Record<string, string[]> = {
  "Andhra Pradesh": ["Bhimavaram", "Nellore", "Kakinada", "Ongole", "Machilipatnam", "Visakhapatnam"],
  "Telangana": ["Hyderabad", "Warangal", "Khammam"],
  "Tamil Nadu": ["Chennai", "Nagapattinam", "Thoothukudi", "Cuddalore"],
  "Odisha": ["Balasore", "Bhubaneswar", "Paradip", "Bhadrak"],
};
const STATES = Object.keys(REGIONS);

interface Page { url: string; title: string; text: string }

async function search(query: string, key: string): Promise<Page[]> {
  const r = await fetch("https://api.firecrawl.dev/v2/search", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit: 4, tbs: "qdr:w", scrapeOptions: { formats: ["markdown"], onlyMainContent: true } }),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) { console.error("Search failed", query, r.status, data?.error); return []; }
  const rows = data?.data?.web ?? (Array.isArray(data?.data) ? data.data : []);
  return rows
    .filter((p: any) => typeof p?.url === "string" && typeof p?.markdown === "string" && p.markdown.length > 50)
    .map((p: any) => ({ url: p.url, title: String(p.title ?? ""), text: p.markdown.slice(0, 5000) }));
}

const shrimpSchema = {
  type: "object", additionalProperties: false, required: ["rates"],
  properties: { rates: { type: "array", items: { type: "object", additionalProperties: false,
    required: ["source", "location", "state", "count_range", "date", "rate_per_kg"],
    properties: { source: { type: "integer" }, location: { type: "string" }, state: { type: "string" }, count_range: { type: "string" }, date: { type: ["string", "null"] }, rate_per_kg: { type: "number" } } } } },
};
const fishSchema = {
  type: "object", additionalProperties: false, required: ["rates"],
  properties: { rates: { type: "array", items: { type: "object", additionalProperties: false,
    required: ["source", "species", "location", "state", "date", "rate_per_kg"],
    properties: { source: { type: "integer" }, species: { type: "string" }, location: { type: "string" }, state: { type: "string" }, date: { type: ["string", "null"] }, rate_per_kg: { type: "number" } } } } },
};

async function extract(kind: "shrimp" | "fish", pages: Page[], today: string) {
  if (pages.length === 0) return [];
  const docs = pages.map((p, i) => `[SOURCE ${i}] ${p.title}\nURL: ${p.url}\n${p.text}`).join("\n\n-----\n\n");
  const instructions = kind === "shrimp"
    ? "Extract farm-gate vannamei/tiger shrimp prices (INR per kg) by count per kg (count_range is the number only, e.g. \"30\")."
    : "Extract fresh fish prices (INR per kg) by species (e.g. Rohu, Katla, Pangasius, Tilapia, Roopchand, Seer, Pomfret).";
  const stream = await streamResponse({
    model: "openai/gpt-6-astra",
    input: [
      { role: "system", content: `${instructions} Today is ${today}. Only include prices that are explicitly printed in a source together with a printed date; date is YYYY-MM-DD of the price as printed, or null if no date is printed. Only include prices for ${STATES.join(", ")}; state must be exactly one of those names. location is the city/market named by the source; if only a state is named use the state name. source is the SOURCE number the price came from. Never guess, average, convert or estimate. Return JSON.` },
      { role: "user", content: docs },
    ],
    text: { format: { type: "json_schema", name: `${kind}_rates`, strict: true, schema: kind === "shrimp" ? shrimpSchema : fishSchema } },
  });
  let out = "";
  for await (const ev of stream) {
    if (ev.type === "response.output_text.delta") out += ev.delta;
  }
  try { return JSON.parse(out).rates ?? []; } catch { console.error("Unparseable extraction", out.slice(0, 300)); return []; }
}

const hostOf = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
const appearsIn = (text: string, n: number) => {
  const plain = text.replace(/,/g, "");
  return new RegExp(`(^|[^0-9.])${String(n).replace(".", "\\.")}([^0-9]|$)`).test(plain);
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const firecrawl = Deno.env.get("FIRECRAWL_API_KEY");

  // Caller must be the daily schedule or a signed-in admin.
  if (authenticateCronRequest(req) !== null) {
    const token = (req.headers.get("Authorization") ?? "").match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token) return json({ error: "Sign in as an admin." }, 401);
    const userClient = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } });
    const { data: { user } } = await userClient.auth.getUser(token);
    if (!user) return json({ error: "Your sign-in has expired." }, 401);
    const { data: isAdmin } = await userClient.rpc("has_role", { _user_id: user.id, _role: "admin" });
    if (!isAdmin) return json({ error: "Admins only" }, 403);
  }
  if (!firecrawl) return json({ error: "Web search is not configured." }, 503);

  try {
    const now = new Date(Date.now() + 5.5 * 3600_000); // IST
    const today = now.toISOString().slice(0, 10);
    const oldest = new Date(now.getTime() - 3 * 86400_000).toISOString().slice(0, 10);

    const shrimpQueries = STATES.map((s) => `vannamei shrimp price today ${s} ${REGIONS[s].slice(0, 3).join(" ")} count rate per kg`);
    const fishQueries = STATES.map((s) => `fish market price today per kg ${s} ${REGIONS[s].slice(0, 3).join(" ")} rohu katla`);
    const dedupe = (lists: Page[][]) => { const seen = new Set<string>(); return lists.flat().filter((p) => !seen.has(p.url) && seen.add(p.url)); };
    const [shrimpPages, fishPages] = await Promise.all([
      Promise.all(shrimpQueries.map((q) => search(q, firecrawl))).then(dedupe),
      Promise.all(fishQueries.map((q) => search(q, firecrawl))).then(dedupe),
    ]);

    const [shrimpRaw, fishRaw] = await Promise.all([extract("shrimp", shrimpPages, today), extract("fish", fishPages, today)]);

    const okDate = (d: unknown) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= oldest && d <= today;
    const seenShrimp = new Set<string>();
    const shrimp = shrimpRaw.flatMap((r: any) => {
      const page = shrimpPages[r.source];
      const rate = Number(r.rate_per_kg); const count = String(r.count_range ?? "").replace(/[^0-9]/g, "");
      if (!page || !okDate(r.date) || !STATES.includes(r.state) || !count || Number(count) < 10 || Number(count) > 200) return [];
      if (!(rate >= 80 && rate <= 1500) || !appearsIn(page.text, rate)) return [];
      const location = String(r.location || r.state).trim().slice(0, 80);
      const key = `${r.date}|${count}|${location.toLowerCase()}`;
      if (seenShrimp.has(key)) return []; seenShrimp.add(key);
      return [{ date: r.date, count_range: count, location, state: r.state, rate_per_kg: rate, source_name: hostOf(page.url), source_url: page.url, collected_by: "ai-web" }];
    });
    const seenFish = new Set<string>();
    const fish = fishRaw.flatMap((r: any) => {
      const page = fishPages[r.source];
      const rate = Number(r.rate_per_kg); const species = String(r.species ?? "").trim().slice(0, 60);
      if (!page || !okDate(r.date) || !STATES.includes(r.state) || !species) return [];
      if (!(rate >= 30 && rate <= 3000) || !appearsIn(page.text, rate)) return [];
      const location = String(r.location || r.state).trim().slice(0, 80);
      const key = `${r.date}|${species.toLowerCase()}|${location.toLowerCase()}`;
      if (seenFish.has(key)) return []; seenFish.add(key);
      return [{ date: r.date, species, location, state: r.state, rate_per_kg: rate, source_name: hostOf(page.url), source_url: page.url, collected_by: "ai-web" }];
    });

    const db = createClient(url, serviceKey, { auth: { persistSession: false } });
    // Never overwrite prices an admin entered by hand.
    const [{ data: adminShrimp }, { data: adminFish }] = await Promise.all([
      db.from("shrimp_rates").select("date, count_range, location").gte("date", oldest).eq("collected_by", "admin"),
      db.from("fish_rates").select("date, species, location").gte("date", oldest).eq("collected_by", "admin"),
    ]);
    const lockedS = new Set((adminShrimp ?? []).map((r) => `${r.date}|${r.count_range}|${r.location.toLowerCase()}`));
    const lockedF = new Set((adminFish ?? []).map((r) => `${r.date}|${r.species.toLowerCase()}|${r.location.toLowerCase()}`));
    const shrimpRows = shrimp.filter((r: any) => !lockedS.has(`${r.date}|${r.count_range}|${r.location.toLowerCase()}`));
    const fishRows = fish.filter((r: any) => !lockedF.has(`${r.date}|${r.species.toLowerCase()}|${r.location.toLowerCase()}`));

    if (shrimpRows.length) {
      const { error } = await db.from("shrimp_rates").upsert(shrimpRows, { onConflict: "date,count_range,location" });
      if (error) throw new Error(`shrimp save: ${error.message}`);
    }
    if (fishRows.length) {
      const { error } = await db.from("fish_rates").upsert(fishRows, { onConflict: "date,species,location" });
      if (error) throw new Error(`fish save: ${error.message}`);
    }
    console.log(`Collected ${shrimpRows.length} shrimp and ${fishRows.length} fish prices from ${shrimpPages.length + fishPages.length} pages`);
    return json({ success: true, shrimpSaved: shrimpRows.length, fishSaved: fishRows.length, pagesRead: shrimpPages.length + fishPages.length,
      sources: [...new Set([...shrimpRows, ...fishRows].map((r: any) => r.source_name))] });
  } catch (e) {
    console.error("Market rate collection failed", e instanceof GatewayError ? e.toJSON() : e);
    return json({ success: false, error: "Could not collect today's prices. Please try again later." }, 500);
  }
});
