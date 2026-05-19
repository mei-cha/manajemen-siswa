import { supabase } from "./supabase";

export async function getUserSession() {
  const { data, error } = await supabase.auth.getUser();

  if (error) return null;
  return data.user;
}