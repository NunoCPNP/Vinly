import { supabase } from "@/lib/supabase";
import { Session } from "@supabase/supabase-js";
import React, { createContext, useEffect, useState } from "react";
import { AuthContextType } from "./Auth.types";

export const AuthContext = createContext<AuthContextType>({
  session: null,
  loading: true,
  user: null,
  signOut: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  function signOut() {
    supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider
      value={{ session, loading, user: session?.user ?? null, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
