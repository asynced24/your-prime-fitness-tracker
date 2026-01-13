import React, { createContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { tokenStorage } from '../services/storage/tokenStorage';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<boolean>;
    logout: () => void;
    register: (username: string, email: string, password: string) => Promise<boolean>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
    children: ReactNode;
}

// Mock user for demo purposes
const mockUser: User = {
    id: 1,
    username: 'athlete',
    email: 'athlete@yourprime.com',
    firstName: 'John',
    lastName: 'Doe',
    createdAt: '2024-01-01T00:00:00Z',
};

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for existing token on mount
        const token = tokenStorage.getToken();
        if (token && !tokenStorage.isTokenExpired(token)) {
            // In a real app, validate token with backend
            setUser(mockUser);
        }
        setIsLoading(false);
    }, []);

    const login = useCallback(async (username: string, password: string): Promise<boolean> => {
        try {
            setIsLoading(true);
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));

            // Mock successful login
            if (username && password) {
                const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZXhwIjoxOTk5OTk5OTk5fQ.mock';
                tokenStorage.setToken(mockToken);
                setUser({ ...mockUser, username });
                return true;
            }
            return false;
        } catch (error) {
            console.error('Login failed:', error);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        tokenStorage.clearTokens();
        setUser(null);
    }, []);

    const register = useCallback(async (
        username: string,
        email: string,
        password: string
    ): Promise<boolean> => {
        try {
            setIsLoading(true);
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 500));

            if (username && email && password) {
                const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiZXhwIjoxOTk5OTk5OTk5fQ.mock';
                tokenStorage.setToken(mockToken);
                setUser({ ...mockUser, username, email });
                return true;
            }
            return false;
        } catch (error) {
            console.error('Registration failed:', error);
            return false;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const value: AuthContextType = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        register,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
