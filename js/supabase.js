import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

export const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    // 'implicit': Links aus Bestätigungs- und Reset-Mails funktionieren auch auf einem anderen Gerät
    // (bei 'pkce' nur im selben Browser, in dem sie angefordert wurden)
    flowType: 'implicit',
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Wirft den Supabase-Fehler, sonst gibt es die Daten zurück
export async function q(promise) {
  const { data, error } = await promise;
  if (error) throw error;
  return data;
}

export const baseUrl = () => location.origin + location.pathname;
