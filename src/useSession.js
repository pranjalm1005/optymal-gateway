import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function useSession() {
  const [session, setSession] = useState(null);
  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return session;
}
