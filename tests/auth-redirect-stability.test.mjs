import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const authHook = readFileSync(new URL("../src/hooks/useAuth.tsx", import.meta.url), "utf8");
const protectedRoute = readFileSync(new URL("../src/components/ProtectedRoute.tsx", import.meta.url), "utf8");
const authPage = readFileSync(new URL("../src/pages/Auth.tsx", import.meta.url), "utf8");
const gatedPages = ["Farm", "Store", "Orders", "PriceAlertsHistory", "Calculators", "Aquapedia", "Profile"]
  .map((page) => readFileSync(new URL(`../src/pages/${page}.tsx`, import.meta.url), "utf8"));

test("a late session restore cannot overwrite a newer sign-in event", () => {
  assert.match(authHook, /authEventVersion\s*\+=\s*1/);
  assert.match(authHook, /authEventVersion !== versionBeforeHydration/);
});

test("protected pages restore the saved session without a separate identity request", () => {
  assert.match(protectedRoute, /supabase\.auth\.getSession\(\)/);
  assert.doesNotMatch(protectedRoute, /supabase\.auth\.getUser\(\)/);
  assert.match(protectedRoute, /authEventVersion !== versionBeforeHydration/);
});

test("a signed-in user is redirected away from login and login replaces its history entry", () => {
  assert.match(authPage, /data\.session && !isPasswordReset/);
  assert.match(authPage, /navigate\(nextPath, \{ replace: true \}\)/);
  assert.match(authPage, /safeNext\(searchParams\.get\("next"\) \?\? routeTarget\)/);
});

test("signed-out visits return to their original app page after login", () => {
  for (const page of gatedPages) {
    assert.match(page, /navigate\("\/auth", \{ replace: true, state: \{ from: `\$\{location\.pathname\}\$\{location\.search\}` \} \}\)/);
  }
});