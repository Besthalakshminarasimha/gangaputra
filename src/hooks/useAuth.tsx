import { useState, useEffect } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let authEventVersion = 0;
    const versionBeforeHydration = authEventVersion;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      authEventVersion += 1;
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    void supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (!active || authEventVersion !== versionBeforeHydration) return;
      const restoredSession = error ? null : session;
      setSession(restoredSession);
      setUser(restoredSession?.user ?? null);
      setLoading(false);
    }).catch(() => {
      if (!active || authEventVersion !== versionBeforeHydration) return;
      setSession(null);
      setUser(null);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    // Always clear the local session, even if the network call failed
    if (error) await supabase.auth.signOut({ scope: "local" });
    setUser(null);
    setSession(null);
  };

  return { user, session, loading, signOut };
};
