import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { INITIAL_USER } from '../data/mockData';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('luxnest_auth') === 'true' || localStorage.getItem('lumiere_auth') === 'true';
  });
  
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('luxnest_user') || localStorage.getItem('lumiere_user');
    return saved ? JSON.parse(saved) : ((localStorage.getItem('luxnest_auth') === 'true' || localStorage.getItem('lumiere_auth') === 'true') ? INITIAL_USER : null);
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));

    const cleanEmail = email.toLowerCase().trim();

    // CLIENT DEMO ACCOUNT (client@demo.com / demo123)
    if (cleanEmail === 'client@demo.com' && (pass === 'demo123' || pass === 'client123')) {
      const clientUser: User = {
        id: 'cli-usr-1',
        email: 'client@demo.com',
        name: 'المهندس أحمد فؤاد الشريف (مالك المشروع)',
        nameEn: 'Eng. Ahmed Al-Sharif (Client)',
        role: 'client',
        roleEn: 'Client / Owner',
        department: 'قسم العملاء والمالكين',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
      };

      setIsAuthenticated(true);
      setUser(clientUser);
      localStorage.setItem('luxnest_auth', 'true');
      localStorage.setItem('luxnest_user', JSON.stringify(clientUser));
      setIsLoading(false);
      return true;
    }

    // ADMIN & DESIGNER DEMO ACCOUNTS
    const validAdminEmails = ['admin@luxnest.com', 'designer@luxnest.com', 'admin@lumiere.com', 'designer@lumiere.com'];
    if ((validAdminEmails.includes(cleanEmail) || cleanEmail.includes('admin')) && (pass === 'demo123' || pass === 'admin123')) {
      const loggedUser: User = {
        ...INITIAL_USER,
        email: cleanEmail.replace('lumiere.com', 'luxnest.com'),
        name: cleanEmail.includes('designer') ? 'المصممة سارة المهيدب' : INITIAL_USER.name,
        nameEn: cleanEmail.includes('designer') ? 'Arch. Sarah Al-Muhaidib' : INITIAL_USER.nameEn,
        role: cleanEmail.includes('designer') ? 'المصمم الرئيسي للمشروعات' : INITIAL_USER.role,
        roleEn: cleanEmail.includes('designer') ? 'Lead Interior Architect' : INITIAL_USER.roleEn,
      };

      setIsAuthenticated(true);
      setUser(loggedUser);
      localStorage.setItem('luxnest_auth', 'true');
      localStorage.setItem('luxnest_user', JSON.stringify(loggedUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('luxnest_auth');
    localStorage.removeItem('luxnest_user');
    localStorage.removeItem('lumiere_auth');
    localStorage.removeItem('lumiere_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
