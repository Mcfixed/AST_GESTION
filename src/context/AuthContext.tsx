import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type UserRole = 'developer' | 'tech_lead' | 'admin';

interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    area?: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string, role: UserRole) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = async (email: string, password: string, role: UserRole) => {
        // Mock authentication - in production, this would call your backend API
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

        const mockUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
            email,
            role,
            area: role === 'developer' ? 'I+D/Programador' : role === 'tech_lead' ? 'I+D/Líder Técnico' : 'Administración'
        };

        setUser(mockUser);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
