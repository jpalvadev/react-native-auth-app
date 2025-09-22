import React, { createContext, useContext, useEffect, useState } from 'react';

import { loginUser, registerUser } from '@/utils/api';
import { jwtDecode } from 'jwt-decode';

import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const JWT_KEY = 'my-jwt-key';

type AuthProps = {
    token: string | null;
    userId: number | null;
    onRegister: (
        email: string,
        password: string,
        name?: string
    ) => Promise<any>;
    onLogin: (email: string, password: string) => Promise<any>;
    onLogout: () => Promise<any>;
    initialized: boolean;
};

interface DecodedToken {
    id: number;
}

const AuthContext = createContext<AuthProps>({} as AuthProps);

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [token, setToken] = useState<string | null>(null);
    const [userId, setUserId] = useState<number | null>(null);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const loadToken = async () => {
            const storedToken = await SecureStore.getItemAsync(JWT_KEY);
            console.log({ storedToken });
            if (storedToken) {
                processToken(storedToken);
            } else {
            }
            setInitialized(true);
        };

        loadToken();
    }, []);

    const processToken = (token: string) => {
        try {
            const decodedToken = jwtDecode<DecodedToken>(token);
            console.log({ decodedToken });
            setToken(token);
            setUserId(decodedToken.id);
            // Configura axios para incluir automáticamente el token JWT en TODAS las peticiones HTTP
            // 'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
            // Esto evita tener que añadir manualmente el header en cada llamada a la API
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } catch (error) {
            console.error(error);
            handleLogout();
        }
    };

    const handleLogin = async (email: string, password: string) => {
        const result = await loginUser(email, password);

        if (result.error) {
            return { error: true, message: result.error };
        }

        processToken(result.data);
        await SecureStore.setItemAsync(JWT_KEY, result.data);
        return result;
    };

    const handleRegister = async (
        email: string,
        password: string,
        name?: string
    ) => {
        const result = await registerUser(email, password, name);
        if (result.error) {
            return { error: true, message: result.error };
        }

        return result;
    };

    const handleLogout = async () => {
        await SecureStore.deleteItemAsync(JWT_KEY);
        setToken(null);
        setUserId(null);
    };

    const value = {
        initialized,
        token,
        userId,
        onRegister: handleRegister,
        onLogin: handleLogin,
        onLogout: handleLogout,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
};
