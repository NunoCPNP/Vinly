import { Session } from "@supabase/supabase-js";

export type AuthContextType = {
  session: Session | null;
  loading: boolean;
  user: any | null;
  signOut: () => void;
};
