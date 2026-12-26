import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  provider: 'email' | 'google' | 'github';
  avatarUrl?: string;
}

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  loginWithEmail: (email: string, password: string) => Promise<boolean>;
  signupWithEmail: (name: string, email: string, password: string) => Promise<boolean>;
  loginWithOAuth: (provider: 'google' | 'github') => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const SESSION_KEY = 'aura_auth_session';
const ACCOUNTS_KEY = 'aura_auth_accounts';

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStoredSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

function loadStoredAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadStoredSession);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const clearError = useCallback(() => setError(null), []);

  const loginWithEmail = useCallback(async (email: string, password: string): Promise<boolean> => {
    setError(null);
    setIsLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 500));
      const accounts = loadStoredAccounts();
      const match = accounts.find(
        (acc) => acc.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (match) {
        if (match.password !== password) {
          setError('Incorrect password for this account.');
          return false;
        }
        setUser({ id: match.id, name: match.name, email: match.email, provider: 'email' });
        return true;
      }
      // Demo fallback so any valid email/password works seamlessly
      if (!email.includes('@') || password.length < 6) {
        setError('Enter a valid email and a password of at least 6 characters.');
        return false;
      }
      const derivedName = email.split('@')[0].replace(/[._-]/g, ' ');
      setUser({
        id: `usr-${Date.now()}`,
        name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
        email: email.trim(),
        provider: 'email',
      });
      return true;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signupWithEmail = useCallback(
    async (name: string, email: string, password: string): Promise<boolean> => {
      setError(null);
      setIsLoading(true);
      try {
        await new Promise((r) => setTimeout(r, 550));
        if (!name.trim()) {
          setError('Full name is required.');
          return false;
        }
        if (!email.includes('@')) {
          setError('Please enter a valid email address.');
          return false;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          return false;
        }
        const accounts = loadStoredAccounts();
        const exists = accounts.some(
          (acc) => acc.email.toLowerCase() === email.trim().toLowerCase()
        );
        if (exists) {
          setError('An account with this email already exists. Please log in.');
          return false;
        }
        const newAccount: StoredAccount = {
          id: `usr-${Date.now()}`,
          name: name.trim(),
          email: email.trim(),
          password,
        };
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, newAccount]));
        setUser({
          id: newAccount.id,
          name: newAccount.name,
          email: newAccount.email,
          provider: 'email',
        });
        return true;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const loginWithOAuth = useCallback(async (provider: 'google' | 'github'): Promise<void> => {
    setError(null);
    setIsLoading(true);
    try {
      // Simulated OAuth 2.0 callback latency
      await new Promise((r) => setTimeout(r, 700));
      setUser({
        id: `oauth-${provider}-${Date.now()}`,
        name: provider === 'google' ? 'Aura Demo User (Google)' : 'Aura Developer (GitHub)',
        email: provider === 'google' ? 'demo.user@gmail.com' : 'dev.user@github.com',
        provider,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setError(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        loginWithEmail,
        signupWithEmail,
        loginWithOAuth,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
