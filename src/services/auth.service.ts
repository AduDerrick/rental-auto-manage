import { supabase } from '../lib/supabase';

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: 'admin';
  };
}

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw new Error(error.message === 'Invalid login credentials' ? 'Identifiants invalides' : error.message);
    if (!data.session?.user) throw new Error('Identifiants invalides');
    const user = data.session.user;
    return {
      token: data.session.access_token,
      user: {
        id: user.id,
        email: user.email ?? '',
        role: 'admin'
      }
    };
  },

  logout: async (): Promise<void> => {
    await supabase.auth.signOut();
  },

  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  getCurrentUser: async (): Promise<{ email: string; role: string } | null> => {
    const session = await authService.getSession();
    if (!session?.user) return null;
    return {
      email: session.user.email ?? '',
      role: 'admin'
    };
  },

  onAuthStateChange: (callback: (user: { email: string; role: string } | null) => void) => {
    return supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!session?.user) {
        callback(null);
        return;
      }
      callback({
        email: session.user.email ?? '',
        role: 'admin'
      });
    });
  }
};
