import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'passenger' | 'driver' | 'admin';
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signup: (name: string, email: string, password: string, role: string, phone?: string) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('safarpk-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Demo login logic
    const demoUsers: Record<string, User> = {
      'passenger@demo.com': { id: '1', name: 'Ahmed Khan', email: 'passenger@demo.com', role: 'passenger' },
      'driver@demo.com': { id: '2', name: 'Ali Raza', email: 'driver@demo.com', role: 'driver' },
      'admin@demo.com': { id: '3', name: 'Admin User', email: 'admin@demo.com', role: 'admin' },
    };

    if (demoUsers[email] && password === 'demo123') {
      setUser(demoUsers[email]);
      localStorage.setItem('safarpk-user', JSON.stringify(demoUsers[email]));
      return;
    }

    // Check localStorage for registered users
    const users = JSON.parse(localStorage.getItem('safarpk-users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const userObj: User = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        phone: foundUser.phone,
      };
      setUser(userObj);
      localStorage.setItem('safarpk-user', JSON.stringify(userObj));
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('safarpk-user');
  };

  const signup = async (name: string, email: string, password: string, role: string, phone?: string) => {
    const users = JSON.parse(localStorage.getItem('safarpk-users') || '[]');
    
    if (users.find((u: any) => u.email === email)) {
      throw new Error('Email already exists');
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: role as 'passenger' | 'driver' | 'admin',
      phone,
    };

    users.push(newUser);
    localStorage.setItem('safarpk-users', JSON.stringify(users));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
