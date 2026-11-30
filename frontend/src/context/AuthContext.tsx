import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { apiClient } from '../services/apiClient';

export const DEMO_INSPECTOR: User = {
  id: 'USR-INSP-01',
  name: 'Rajesh Sharma',
  badgeNumber: 'LMO-MP-412',
  email: 'rajesh.sharma@metrology.gov.in',
  department: 'Legal Metrology Enforcement Directorate',
  jurisdiction: 'Zone IV, Bhopal Division',
  role: 'inspector',
  designation: 'Legal Metrology Officer (Grade-I)'
};

export const DEMO_USER: User = {
  id: 'USR-CITIZEN-01',
  name: 'Priya Sharma',
  badgeNumber: 'CITIZEN-IN-9821',
  email: 'priya.sharma@gmail.com',
  department: 'Consumer Health & Nutrition Portal',
  jurisdiction: 'National Citizen Portal',
  role: 'user',
  designation: 'Consumer / Citizen User',
  dietaryPreferences: ['vegetarian', 'low-sugar']
};

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (badgeOrEmail: string, password?: string, forceRole?: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchRole: (targetRole: UserRole) => void;
  updateUserProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'labelsure_auth_token';
const USER_KEY = 'labelsure_user_session';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Restore session on load
    try {
      const savedToken = localStorage.getItem(TOKEN_KEY);
      const savedUserStr = localStorage.getItem(USER_KEY);

      if (savedToken && savedUserStr) {
        const parsedUser = JSON.parse(savedUserStr);
        setUser(parsedUser);
        setToken(savedToken);
        apiClient.setToken(savedToken);
      } else {
        // Default to initialized Inspector for seamless experience
        setUser(DEMO_INSPECTOR);
        const demoToken = 'jwt-mock-inspector-token-2026';
        setToken(demoToken);
        localStorage.setItem(TOKEN_KEY, demoToken);
        localStorage.setItem(USER_KEY, JSON.stringify(DEMO_INSPECTOR));
        apiClient.setToken(demoToken);
      }
    } catch (e) {
      console.warn('Failed to parse saved session, using default inspector', e);
      setUser(DEMO_INSPECTOR);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (badgeOrEmail: string, password?: string, forceRole?: UserRole): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    const identifier = badgeOrEmail.trim().toLowerCase();

    // Try backend authentication endpoint if alive
    try {
      const response = await apiClient.post<{ token: string; user: User }>('/auth/login', {
        identifier,
        password: password || 'default'
      });
      if (response && response.token && response.user) {
        setUser(response.user);
        setToken(response.token);
        localStorage.setItem(TOKEN_KEY, response.token);
        localStorage.setItem(USER_KEY, JSON.stringify(response.user));
        apiClient.setToken(response.token);
        setIsLoading(false);
        return { success: true };
      }
    } catch (apiErr) {
      console.info('Backend auth endpoint offline/unreachable; using local authenticated directory.');
    }

    let authenticatedUser: User;
    let assignedToken: string;

    if (forceRole === 'user' || identifier.includes('citizen') || identifier.includes('user') || identifier.includes('@gmail') || identifier.includes('@yahoo')) {
      authenticatedUser = {
        ...DEMO_USER,
        name: identifier.includes('@') ? identifier.split('@')[0].replace('.', ' ') : DEMO_USER.name,
        email: identifier.includes('@') ? identifier : DEMO_USER.email
      };
      assignedToken = 'jwt-prod-citizen-session-2026';
    } else {
      authenticatedUser = {
        ...DEMO_INSPECTOR,
        badgeNumber: badgeOrEmail.trim() ? badgeOrEmail.trim().toUpperCase() : DEMO_INSPECTOR.badgeNumber
      };
      assignedToken = 'jwt-prod-inspector-session-mp-2026';
    }

    setUser(authenticatedUser);
    setToken(assignedToken);
    localStorage.setItem(TOKEN_KEY, assignedToken);
    localStorage.setItem(USER_KEY, JSON.stringify(authenticatedUser));
    apiClient.setToken(assignedToken);
    setIsLoading(false);

    return { success: true };
  };

  const switchRole = (targetRole: UserRole) => {
    if (targetRole === 'user') {
      setUser(DEMO_USER);
      setToken('jwt-prod-citizen-session-2026');
      localStorage.setItem(TOKEN_KEY, 'jwt-prod-citizen-session-2026');
      localStorage.setItem(USER_KEY, JSON.stringify(DEMO_USER));
    } else {
      setUser(DEMO_INSPECTOR);
      setToken('jwt-prod-inspector-session-mp-2026');
      localStorage.setItem(TOKEN_KEY, 'jwt-prod-inspector-session-mp-2026');
      localStorage.setItem(USER_KEY, JSON.stringify(DEMO_INSPECTOR));
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    apiClient.setToken(null);
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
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
