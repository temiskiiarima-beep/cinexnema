import { createClient, SupabaseClient } from "@supabase/supabase-js";

import appConfig from "../../config";
const supabaseUrl = appConfig.supabase.url;
const serviceRoleKey = appConfig.supabase.serviceRoleKey;
const anonKey = appConfig.supabase.anonKey;

export const getSupabaseAdmin = (): SupabaseClient => {
  if (!supabaseUrl) throw new Error("SUPABASE_URL is not set");
  const key = serviceRoleKey || anonKey;
  if (!key)
    throw new Error("SUPABASE keys are not set (need SERVICE_ROLE or ANON)");
  if (!serviceRoleKey) {
    console.warn(
      "Using Supabase anon key in getSupabaseAdmin fallback. Set SUPABASE_SERVICE_ROLE_KEY for full access.",
    );
  }
  return createClient(supabaseUrl, key);
};

export const getSupabaseAnon = (): SupabaseClient => {
  if (!supabaseUrl) throw new Error("SUPABASE_URL is not set");
  if (!anonKey)
    throw new Error("VITE_SUPABASE_ANON_KEY or SUPABASE_ANON_KEY is not set");
  return createClient(supabaseUrl, anonKey);
};
