// Service d'authentification mocké avec JWT

const MOCK_ADMIN_CREDENTIALS = {
  email: 'admin@rentalauto.fr',
  password: 'adminDerrick'
};

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    role: 'admin';
  };
}

// Génère un JWT mocké simple (base64)
function generateMockToken(email: string): string {
  const payload = {
    email,
    role: 'admin',
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24h
  };
  return btoa(JSON.stringify(payload));
}

// Décode le token mocké
function decodeMockToken(token: string): any {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
}

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    // Simule un délai réseau
    await new Promise(resolve => setTimeout(resolve, 500));

    if (
      email === MOCK_ADMIN_CREDENTIALS.email &&
      password === MOCK_ADMIN_CREDENTIALS.password
    ) {
      const token = generateMockToken(email);
      localStorage.setItem('auth_token', token);
      
      return {
        token,
        user: {
          id: '1',
          email,
          role: 'admin'
        }
      };
    }

    throw new Error('Identifiants invalides');
  },

  logout: (): void => {
    localStorage.removeItem('auth_token');
  },

  getCurrentUser: (): { email: string; role: string } | null => {
    const token = localStorage.getItem('auth_token');
    if (!token) return null;

    const decoded = decodeMockToken(token);
    if (!decoded || decoded.exp < Date.now()) {
      localStorage.removeItem('auth_token');
      return null;
    }

    return {
      email: decoded.email,
      role: decoded.role
    };
  },

  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null;
  }
};

