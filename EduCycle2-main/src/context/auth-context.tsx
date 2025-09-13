
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, UserRole } from '@/lib/types';
import { getUsers, addUser as apiAddUser, updateUser as apiUpdateUser, deleteUser as apiDeleteUser } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  updateUser: (userId: string, data: Partial<User>) => void;
  deleteUser: (userId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
        setIsLoading(true);
        // Try to load users from localStorage first
        const storedUsers = localStorage.getItem('allUsers');
        if (storedUsers) {
            setUsers(JSON.parse(storedUsers));
        } else {
            // If not in localStorage, fetch from API and populate localStorage
            const fetchedUsers = await getUsers();
            setUsers(fetchedUsers);
            localStorage.setItem('allUsers', JSON.stringify(fetchedUsers));
        }

        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    };
    loadData();
  }, []);

  const login = (email: string, password: string, role: UserRole): boolean => {
    // This is a mock login. In a real app, you'd verify credentials.
    const foundUser = users.find(u => u.email === email && u.role === role);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const signup = async (name: string, email: string, password: string, role: UserRole) => {
    const newUser: Omit<User, 'id'> = {
        name,
        email,
        isVerified: false,
        role: role
    };
    
    const addedUser = await apiAddUser(newUser);

    setUsers(prevUsers => {
      const newUsers = [...prevUsers, addedUser];
      localStorage.setItem('allUsers', JSON.stringify(newUsers));
      return newUsers;
    });

    setUser(addedUser);
    localStorage.setItem('currentUser', JSON.stringify(addedUser));
  }

  const updateUser = async (userId: string, data: Partial<User>) => {
    const updatedUser = await apiUpdateUser(userId, data);
    if (updatedUser) {
        setUsers(prevUsers => {
            const newUsers = prevUsers.map(u => u.id === userId ? updatedUser : u);
            localStorage.setItem('allUsers', JSON.stringify(newUsers));
            return newUsers;
        });

        if (user?.id === userId) {
            setUser(updatedUser);
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        }
    }
  }

  const deleteUser = async (userId: string) => {
    const success = await apiDeleteUser(userId);
    if (success) {
      const newUsers = await getUsers(); // Re-fetch the truth from the "database"
      setUsers(newUsers);
      localStorage.setItem('allUsers', JSON.stringify(newUsers));
      
      // Also refetch products to reflect cascade deletes
      // In a real app, you might have a more targeted way to do this.
      // For this mock setup, we'll clear the products cache to force a refetch.
      localStorage.removeItem('allProducts');
    }
  }

  if (isLoading) {
      return null;
  }

  return (
    <AuthContext.Provider value={{ user, users, login, logout, signup, updateUser, deleteUser }}>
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
