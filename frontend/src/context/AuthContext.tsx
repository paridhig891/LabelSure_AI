import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { apiClient } from '../services/apiClient';

export const SEEDED_INSPECTOR_HINT = {
  identifier: 'LMO-MP-412',
  email: 'rajesh.sharma@metrology.gov.in'
};

export const SEEDED_USER_HINT = {
  email: 'priya.sharma@gmail.com'
};

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  badgeNumber?: string;
  department?: string;
  jurisdiction?: string;
  designation?: string;
  dietaryPreferences?: string[];
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (badgeOrEmail: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (payload: RegisterPayload) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchRole: (targetRole: UserRole) => void;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'labelsure_jwt_v2';
const USER_KEY = 'labelsure_user_v2';

const isRealJwt = (t: string | null): t is string =>
  !!t && /^[^.]+\.[^.]+\.[^.]+$/.test(t);

const normalizeUser = (u: User): User => ({
  ...u,
  role: String(u.role).toLowerCase() === 'inspector' ? 'inspector' : 'user'
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Clear any legacy mock/mixed session keys
        localStorage.removeItem('labelsure_auth_token');
        localStorage.removeItem('labelsure_user_session');
        localStorage.removeItem('labelsure_token');

        const savedToken = localStorage.getItem(TOKEN_KEY);
        const savedUserStr = localStorage.getItem(USER_KEY);

        if (isRealJwt(savedToken)) {
          apiClient.setToken(savedToken);
          setToken(savedToken);
          if (savedUserStr) {
            setUser(normalizeUser(JSON.parse(savedUserStr)));
          }
          // Verify token with backend /auth/me
          try {
            const freshUser = await apiClient.get<User>('/auth/me');
            if (freshUser) {
              const norm = normalizeUser(freshUser);
              setUser(norm);
              localStorage.setItem(USER_KEY, JSON.stringify(norm));
            }
          } catch (err: any) {
            if (err?.status === 401 || err?.status === 403) {
              localStorage.removeItem(TOKEN_KEY);
              localStorage.removeItem(USER_KEY);
              apiClient.setToken(null);
              setToken(null);
              setUser(null);
            }
          }
        } else {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
          apiClient.setToken(null);
        }
      } catch {
        setUser(null);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = async (badgeOrEmail: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<{ token: string; user: User }>('/auth/login', {
        identifier: badgeOrEmail.trim(),
        password
      });
      const norm = normalizeUser(response.user);
      setUser(norm);
      setToken(response.token);
      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_KEY, JSON.stringify(norm));
      apiClient.setToken(response.token);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Authentication failed. Ensure backend & MySQL are running.' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: RegisterPayload): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const response = await apiClient.post<{ token: string; user: User }>('/auth/register', payload);
      const norm = normalizeUser(response.user);
      setUser(norm);
      setToken(response.token);
      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_KEY, JSON.stringify(norm));
      apiClient.setToken(response.token);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Registration failed.' };
    } finally {
      setIsLoading(false);
    }
  };

  const switchRole = (targetRole: UserRole) => {
    // Log out so user can authenticate into the target role cleanly
    logout();
    void targetRole;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    apiClient.setToken(null);
  };

  const updateUserProfile = async (updates: Partial<User>) => {
    if (!user) return;
    const updated = normalizeUser(await apiClient.put<User>('/auth/profile', updates));
    setUser(updated);
    localStorage.setItem(USER_KEY, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        switchRole,
        updateUserProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
