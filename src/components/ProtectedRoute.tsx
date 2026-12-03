import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

/** Renders children only for a server-verified signed-in user; otherwise sends to /auth. */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [state, setState] = useState<"checking" | "in" | "out">("checking");

  useEffect(() => {
    let active = true;
    let authEventVersion = 0;
    const versionBeforeHydration = authEventVersion;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      authEventVersion += 1;
      if (event === "SIGNED_OUT" || !session) setState("out");
      else setState("in");
    });

    void supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (!active || authEventVersion !== versionBeforeHydration) return;
      setState(!error && session ? "in" : "out");
    }).catch(() => {
      if (!active || authEventVersion !== versionBeforeHydration) return;
      setState("out");
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [location.pathname]);

  if (state === "checking") {
    return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Checking sign-in…</div>;
  }
  if (state === "out") return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  return <>{children}</>;
};

export default ProtectedRoute;
