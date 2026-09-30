import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, Language } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<{ error?: string }>;
  register: (data: RegisterFormData) => Promise<{ error?: string }>;
  logout: () => void;
}

export interface RegisterFormData {
  fullName: string;
  mobile: string;
  email: string;
  password: string;
  preferredLanguage: Language;
  village?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'skincare_ai_user_session';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function initAuth() {
      if (isSupabaseConfigured) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            setUser({
              id: session.user.id,
              email: session.user.email || '',
              fullName: session.user.user_metadata?.full_name || 'Healthcare User',
              mobile: session.user.user_metadata?.mobile || '',
              village: session.user.user_metadata?.village || '',
              preferredLanguage: session.user.user_metadata?.preferred_language || 'en',
            });
          }
        } catch (err) {
          console.warn('Supabase auth session check warning:', err);
        }
      } else {
        // Fallback to local session storage
        const saved = localStorage.getItem(AUTH_STORAGE_KEY);
        if (saved) {
          try {
            setUser(JSON.parse(saved));
          } catch {
            localStorage.removeItem(AUTH_STORAGE_KEY);
          }
        }
      }
      setLoading(false);
    }

    initAuth();

    if (isSupabaseConfigured) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            fullName: session.user.user_metadata?.full_name || 'Healthcare User',
            mobile: session.user.user_metadata?.mobile || '',
            village: session.user.user_metadata?.village || '',
            preferredLanguage: session.user.user_metadata?.preferred_language || 'en',
          });
        } else {
          setUser(null);
        }
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  const login = async (email: string, pass: string): Promise<{ error?: string }> => {
    setLoading(true);
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      });
      setLoading(false);
      if (error) {
        return { error: error.message };
      }
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email || email,
          fullName: data.user.user_metadata?.full_name || 'Healthcare User',
          mobile: data.user.user_metadata?.mobile || '',
          village: data.user.user_metadata?.village || '',
        });
      }
      return {};
    } else {
      // Local Auth simulation logic
      await new Promise((res) => setTimeout(res, 600));
      if (!email || !pass) {
        setLoading(false);
        return { error: 'Please provide both email and password.' };
      }
      const newUser: UserProfile = {
        id: `USR-${Date.now()}`,
        email,
        fullName: email.split('@')[0] || 'Community Member',
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
      setLoading(false);
      return {};
    }
  };

  const register = async (data: RegisterFormData): Promise<{ error?: string }> => {
    setLoading(true);
    if (isSupabaseConfigured) {
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
            mobile: data.mobile,
            village: data.village,
            preferred_language: data.preferredLanguage,
          },
        },
      });
      setLoading(false);
      if (error) {
        return { error: error.message };
      }
      if (authData.user) {
        setUser({
          id: authData.user.id,
          email: data.email,
          fullName: data.fullName,
          mobile: data.mobile,
          village: data.village,
          preferredLanguage: data.preferredLanguage,
        });
      }
      return {};
    } else {
      await new Promise((res) => setTimeout(res, 800));
      const newUser: UserProfile = {
        id: `USR-${Date.now()}`,
        email: data.email,
        fullName: data.fullName,
        mobile: data.mobile,
        village: data.village,
        preferredLanguage: data.preferredLanguage,
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
      setLoading(false);
      return {};
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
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
