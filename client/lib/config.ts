// Configurações de ambiente para XNEMA

export const config = {
  // URLs base
  production: {
    baseUrl: "https://cinexnema.com",
    supabaseUrl: (import.meta as any).env?.VITE_SUPABASE_URL,
    supabaseAnonKey: (import.meta as any).env?.VITE_SUPABASE_ANON_KEY,
  },
  development: {
    baseUrl: window.location.origin,
    supabaseUrl: (import.meta as any).env?.VITE_SUPABASE_URL,
    supabaseAnonKey: (import.meta as any).env?.VITE_SUPABASE_ANON_KEY,
  },
};

// Detectar ambiente
export const isProduction =
  window.location.hostname === "cinexnema.com" ||
  window.location.hostname === "www.cinexnema.com";

export const isDevelopment =
  window.location.hostname === "localhost" ||
  window.location.hostname.includes("fly.dev") ||
  window.location.hostname.includes("vercel.app") ||
  window.location.hostname.includes("netlify.app") ||
  window.location.hostname.includes("127.0.0.1") ||
  window.location.port === "8080" ||
  window.location.port === "3000";

// Configuração atual baseada no ambiente
export const currentConfig = isProduction
  ? config.production
  : config.development;

// URLs específicas para redirecionamento
export const getRedirectUrls = () => {
  const baseUrl = currentConfig.baseUrl;

  return {
    emailConfirmed: `${baseUrl}/confirmed`,
    resetPassword: `${baseUrl}/reset-password`,
    login: `${baseUrl}/login`,
    register: `${baseUrl}/register`,
  };
};

// Configurações para Supabase Auth
export const getSupabaseAuthConfig = () => {
  const redirectUrls = getRedirectUrls();

  return {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: "pkce",
    redirectTo: redirectUrls.emailConfirmed, // Padrão para registro
    resetPasswordRedirectTo: redirectUrls.resetPassword,
  };
};

// Debug info
console.log("🌍 Ambiente detectado:", {
  hostname: window.location.hostname,
  isProduction,
  isDevelopment,
  baseUrl: currentConfig.baseUrl,
  redirectUrls: getRedirectUrls(),
});

export default currentConfig;
