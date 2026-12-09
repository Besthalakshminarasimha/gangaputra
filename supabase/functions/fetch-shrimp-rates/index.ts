import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST" && req.method !== "GET") return json({ success: false, error: "Method not allowed" }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
    if (!url || !key) return json({ success: false, error: "Market rates are unavailable." }, 503);
    const db = createClient(url, key, { auth: { persistSession: false } });
    let requestedLocation: string | null = null;
    if (req.method === "POST") {
      try {
        const body = await req.json();
        if (body?.location !== undefined && (typeof body.location !== "string" || body.location.length > 100)) return json({ success: false, error: "Invalid market filter." }, 400);
        requestedLocation = typeof body?.location === "string" ? body.location.trim().toLocaleLowerCase() : null;
      } catch {
        return json({ success: false, error: "Invalid request body." }, 400);
      }
    }

    const today = new Date().toISOString().slice(0, 10);
    const { data, error } = await db.from("shrimp_rates").select("location, state, count_range, date, rate_per_kg, source_name, source_url, collected_by").lte("date", today).order("date", { ascending: false }).limit(3000);
    if (error) {
      console.error("Published shrimp rate query failed", error.message);
      return json({ success: false, error: "Could not load published shrimp prices." }, 503);
    }

    const latest = new Map<string, { location: string; state: string; count_range: string; date: string; rate_per_kg: number; source_name: string | null; source_url: string | null; collected_by: string }>();
    for (const rate of data ?? []) {
      const key = `${rate.location.toLocaleLowerCase()}::${rate.state ?? ""}::${rate.count_range}`;
      if (!latest.has(key)) latest.set(key, rate);
    }
    const grouped = new Map<string, { location: string; state: string; date: string; rates: { count_range: string; rate_per_kg: number; date: string; source_name: string | null; source_url: string | null; collected_by: string }[]; source: "verified-market-reports" }>();
    for (const rate of latest.values()) {
      if (requestedLocation && !rate.location.toLocaleLowerCase().includes(requestedLocation)) continue;
      const groupKey = `${rate.location}::${rate.state ?? ""}`;
      const group = grouped.get(groupKey) ?? { location: rate.location, state: rate.state ?? "", date: rate.date, rates: [], source: "verified-market-reports" as const };
      if (rate.date > group.date) group.date = rate.date;
      group.rates.push({ count_range: rate.count_range, rate_per_kg: rate.rate_per_kg, date: rate.date, source_name: rate.source_name, source_url: rate.source_url, collected_by: rate.collected_by });
      grouped.set(groupKey, group);
    }
    const result = [...grouped.values()].map((market) => ({ ...market, rates: market.rates.sort((a, b) => Number(a.count_range) - Number(b.count_range)) }));
    return json({ success: true, data: result, totalLocations: result.length, source: "verified-market-reports", unavailable: result.length === 0 });
  } catch (error) {
    console.error("Published shrimp prices unavailable", error);
    return json({ success: false, error: "Could not load published shrimp prices." }, 500);
  }
});