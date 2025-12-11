
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Check local storage on mount
    const storedUser = localStorage.getItem('cebu_safe_tour_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        let role: UserRole = 'tourist';
        let name = 'Alex Tourist';
        let agency = undefined;
        let unit = undefined;

        // Role-based logic for demo
        if (email.includes('admin')) {
          role = 'admin';
          name = 'Admin Officer';
          agency = 'Cebu City Government';
        } else if (email.includes('rescue') || email.includes('police')) {
          role = 'respondent';
          name = 'Officer on Duty';
          agency = 'Emergency Response Unit Foundation';
          unit = 'Alpha-1';
        } else if (email.includes('staff')) {
          role = 'staff';
          name = 'Tourism Staff';
          agency = 'Cebu Tourism Office';
        }

        const mockUser: UserProfile = {
          id: 'u-' + Date.now(),
          name: name,
          email: email,
          role: role,
          emergencyContact: '+63 917 123 4567',
          bloodType: 'O+',
          medications: 'None',
          status: 'Active',
          agency,
          unit
        };
        setUser(mockUser);
        localStorage.setItem('cebu_safe_tour_user', JSON.stringify(mockUser));
        resolve();
      }, 800);
    });
  };

  const register = async (email: string, password: string, name: string) => {
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newUser: UserProfile = {
          id: 'u-' + Date.now(),
          name: name,
          email: email,
          role: 'tourist',
          emergencyContact: '',
          bloodType: '',
          medications: '',
          status: 'Active'
        };
        setUser(newUser);
        localStorage.setItem('cebu_safe_tour_user', JSON.stringify(newUser));
        resolve();
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cebu_safe_tour_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
