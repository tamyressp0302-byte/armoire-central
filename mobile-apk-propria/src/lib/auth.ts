import * as SecureStore from 'expo-secure-store';

const SUPABASE_URL = 'https://wcuutgmwlipshdpqxbim.supabase.co';
const SUPABASE_KEY = 'sb_publishable_sbX0g8RVoczkFCE4rRtrzQ_n7xvWHL1';
const STORAGE_KEY = 'armoire.auth.session.v1';

export type AuthSession = { access_token: string; refresh_token: string; expires_at?: number; user: { email?: string; user_metadata?: { full_name?: string; nome?: string; [key: string]: unknown } } };

async function requisicao<T>(path: string, body: unknown, accessToken?: string): Promise<T> {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}) },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.msg || result.message || result.error_description || result.error || 'Não foi possível concluir. Tente novamente.');
    (error as Error & { code?: string }).code = result.error_code || result.code;
    throw error;
  }
  return result as T;
}

export async function entrar(email: string, password: string) {
  const session = await requisicao<AuthSession & { expires_in?: number }>('token?grant_type=password', { email: email.trim().toLowerCase(), password });
  session.expires_at = session.expires_at || Math.floor(Date.now() / 1000) + (session.expires_in || 3600);
  await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(session));
  return session;
}

export async function cadastrar(nome: string, email: string, password: string) {
  const result = await requisicao<AuthSession & { expires_in?: number }>('signup', { email: email.trim().toLowerCase(), password, data: { full_name: nome.trim(), nome: nome.trim() } });
  if (result.access_token && result.refresh_token) {
    result.expires_at = result.expires_at || Math.floor(Date.now() / 1000) + (result.expires_in || 3600);
    await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(result));
  }
  return result;
}

export async function restaurarSessao(): Promise<AuthSession | null> {
  const raw = await SecureStore.getItemAsync(STORAGE_KEY);
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw) as AuthSession;
    if (saved.expires_at && saved.expires_at * 1000 > Date.now() + 60_000) return saved;
    const refreshed = await requisicao<AuthSession & { expires_in?: number }>('token?grant_type=refresh_token', { refresh_token: saved.refresh_token });
    refreshed.expires_at = refreshed.expires_at || Math.floor(Date.now() / 1000) + (refreshed.expires_in || 3600);
    await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(refreshed));
    return refreshed;
  } catch {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    return null;
  }
}

export async function sair() { await SecureStore.deleteItemAsync(STORAGE_KEY); }

export async function atualizarConta(session: AuthSession, dados: { nome: string; email: string; novaSenha?: string }): Promise<AuthSession> {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: 'PUT',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: dados.email.trim().toLowerCase(), data: { ...session.user.user_metadata, full_name: dados.nome.trim(), nome: dados.nome.trim() }, ...(dados.novaSenha ? { password: dados.novaSenha } : {}) }),
  });
  const user = await response.json();
  if (!response.ok) throw new Error(user.msg || user.message || user.error_description || user.error || 'Não foi possível atualizar seus dados.');
  const updated = { ...session, user };
  await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function mensagemAuth(error: unknown) {
  const message = error instanceof Error ? error.message : '';
  if (/invalid login credentials/i.test(message)) return 'E-mail ou senha incorretos.';
  if (/email not confirmed/i.test(message)) return 'Confirme seu e-mail antes de entrar.';
  if (/already registered|user already registered|already been registered/i.test(message)) return 'Este e-mail já tem cadastro.';
  if (/password should be at least|weak password/i.test(message)) return 'Use uma senha de pelo menos 6 caracteres.';
  return message || 'Não foi possível conectar à conta. Verifique a internet e tente novamente.';
}
