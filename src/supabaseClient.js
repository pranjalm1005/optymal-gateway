import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_KEY;

// null until .env.local is filled in, so the rest of the site still loads
export const supabase = url && key ? createClient(url, key, { auth: { flowType: "pkce" } }) : null;
