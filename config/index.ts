// Centralized configuration for both client (Vite) and server (Node)
// Reads from VITE_* on client and from process.env on server. Avoids committing secrets.

const isBrowser = typeof window !== "undefined";

function getEnv(
  key: string,
  fallback: string | undefined = undefined,
): string | undefined {
  if (isBrowser) {
    // Vite exposes client env on import.meta.env
    const viteEnv = (import.meta as any)?.env || {};
    return (viteEnv[key] as string) ?? fallback;
  }
  return (process?.env?.[key] as string) ?? fallback;
}

export const appConfig = {
  base: {
    url: isBrowser
      ? window.location.origin
      : process.env.PUBLIC_BASE_URL || process.env.BASE_URL || "",
  },
  supabase: {
    url: getEnv("VITE_SUPABASE_URL") || getEnv("SUPABASE_URL") || "",
    anonKey:
      getEnv("VITE_SUPABASE_ANON_KEY") || getEnv("SUPABASE_ANON_KEY") || "",
    serviceRoleKey:
      getEnv("SUPABASE_SERVICE_ROLE_KEY") ||
      getEnv("SUPABASE_SERVICE_ROLE") ||
      "",
  },
  payments: {
    stripePublicKey:
      getEnv("VITE_STRIPE_PUBLIC_KEY") || getEnv("STRIPE_PUBLIC_KEY") || "",
    stripeSecretKey: getEnv("STRIPE_SECRET_KEY") || "",
    mercadoPagoAccessToken: getEnv("MERCADO_PAGO_ACCESS_TOKEN") || "",
    mercadoPagoPublicKey:
      getEnv("VITE_MERCADO_PAGO_PUBLIC_KEY") ||
      getEnv("MERCADO_PAGO_PUBLIC_KEY") ||
      "",
  },
  apiVideo: {
    apiKey: getEnv("VITE_APIVIDEO_API_KEY") || getEnv("APIVIDEO_API_KEY") || "",
    baseUrl: getEnv("APIVIDEO_BASE_URL") || "https://ws.api.video",
  },
} as const;

export default appConfig;
