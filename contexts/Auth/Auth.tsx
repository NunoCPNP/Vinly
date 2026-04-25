import { supabase } from "@/lib/supabase";
import { Session } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  AuthContextType,
  AuthProviderProps,
  AuthUser,
  UserRow,
} from "./Auth.types";

async function loadUserProfileByAuthId(
  authUserId: string,
): Promise<UserRow | null> {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", authUserId)
    .maybeSingle();

  if (error) {
    console.warn("[Auth] Failed to load user row:", error.message);
    return null;
  }

  return data as UserRow | null;
}

export const AuthContext = createContext<AuthContextType>({
  session: null,
  loading: true,
  user: null,
  isProfileLoading: false,
  signOut: () => {},
  refetchUserProfile: async () => {},
});

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserRow | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(false);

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

  const refetchUserProfile = useCallback(async () => {
    const authUserId = session?.user?.id;

    if (!authUserId) {
      return;
    }

    setIsProfileLoading(true);

    const userProfile = await loadUserProfileByAuthId(authUserId);
    setProfile(userProfile);

    setIsProfileLoading(false);
  }, [session?.user?.id]);

  useEffect(() => {
    const authUserId = session?.user?.id;
    if (!authUserId) {
      setProfile(null);
      setIsProfileLoading(false);
      return;
    }

    let cancelled = false;
    setIsProfileLoading(true);

    void loadUserProfileByAuthId(authUserId).then((row) => {
      if (cancelled) {
        return;
      }
      setProfile(row);
      setIsProfileLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [session?.user?.id]);

  const signOut = useCallback(() => {
    setProfile(null);
    void supabase.auth.signOut();
  }, []);

  const user = useMemo((): AuthUser | null => {
    if (!session?.user?.email) {
      return null;
    }

    return {
      id: session.user.id,
      email: session.user.email,
      profile,
    };
  }, [session?.user?.id, session?.user?.email, profile]);

  const value = useMemo<AuthContextType>(
    () => ({
      session,
      loading,
      user,
      isProfileLoading,
      signOut,
      refetchUserProfile,
    }),
    [session, loading, user, isProfileLoading, signOut, refetchUserProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
