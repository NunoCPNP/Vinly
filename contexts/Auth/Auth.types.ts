import { usersTable } from "@/db/schema";
import { Session } from "@supabase/supabase-js";
import type { InferSelectModel } from "drizzle-orm";
import { ReactNode } from "react";

export type UserRow = InferSelectModel<typeof usersTable>;

export type AuthUser = {
  id: string;
  email: string;
  /** Row from the app `users` table when the profile exists for this account. */
  profile: UserRow | null;
};

export type AuthContextType = {
  session: Session | null;
  loading: boolean;
  user: AuthUser | null;
  /** True while a session exists and the `users` row is still being loaded. */
  isProfileLoading: boolean;
  signOut: () => void;
  refetchUserProfile: () => Promise<void>;
};

export type AuthProviderProps = {
  children: ReactNode;
};
