import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, NotificationPreferences } from '../types';
import { mockUser, mockUserAuth } from '../data/mockData';

interface AuthContextType {
  currentUser: User | null;
  login: (taxId: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUserPreferences: (preferences: NotificationPreferences) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Helper to get user preferences from a mocked storage
const getMockUserPreferences = (taxId: string): NotificationPreferences => {
    try {
        const prefsJson = localStorage.getItem(`notificationPrefs_${taxId}`);
        if (prefsJson) {
            return JSON.parse(prefsJson);
        }
        // If it's the mock user and no prefs are stored, use defaults from mockData
        if(taxId === mockUser.taxId) {
            return mockUser.notificationPreferences || { email: false, sms: false };
        }
    } catch (error) {
        console.error("Failed to parse user preferences from localStorage", error);
    }
    return { email: false, sms: false }; // Default for any other user
};


export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
        const userJson = localStorage.getItem('currentUser');
        if (userJson) {
            const user = JSON.parse(userJson);
            // Also load their preferences
            user.notificationPreferences = getMockUserPreferences(user.taxId);
            return user;
        }
        return null;
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        return null;
    }
  });

  useEffect(() => {
    try {
        if (currentUser) {
            // Store main user object without preferences
            const userToStore = { taxId: currentUser.taxId, name: currentUser.name };
            localStorage.setItem('currentUser', JSON.stringify(userToStore));
            // Store preferences separately
            if(currentUser.notificationPreferences) {
                localStorage.setItem(`notificationPrefs_${currentUser.taxId}`, JSON.stringify(currentUser.notificationPreferences));
            }
        } else {
            localStorage.removeItem('currentUser');
            // Note: We don't remove preferences on logout, so they persist for next login
        }
    } catch (error) {
        console.error("Failed to save user data to localStorage", error);
    }
  }, [currentUser]);

  const login = async (taxId: string, password: string): Promise<boolean> => {
    // Simulate API call
    return new Promise(resolve => {
      setTimeout(() => {
        if (taxId === mockUserAuth.taxId && password === mockUserAuth.password) {
          const user: User = { 
              taxId: mockUser.taxId, 
              name: mockUser.name,
              notificationPreferences: getMockUserPreferences(mockUser.taxId)
            };
          setCurrentUser(user);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 500);
    });
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUserPreferences = (preferences: NotificationPreferences) => {
      if (currentUser) {
          setCurrentUser({ ...currentUser, notificationPreferences: preferences });
      }
  };

  const value = {
    currentUser,
    login,
    logout,
    updateUserPreferences
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};