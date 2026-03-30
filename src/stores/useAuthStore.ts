import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type User, type AuthState } from '../types/index';

/**
 * Store de autenticação com persistência no localStorage
 */
export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            // Login mockado - aceita qualquer email/senha não vazio
            login: async (email: string, password: string) => {
                // Simula delay de rede
                await new Promise(resolve => setTimeout(resolve, 600));

                if (email && password) {
                    const userName = email.split('@')[0];
                    const user: User = {
                        id: '1',
                        name: userName.charAt(0).toUpperCase() + userName.slice(1),
                        email,
                    };

                    set({ user, isAuthenticated: true });
                    return true;
                }
                return false;
            },

            // Logout limpa o estado
            logout: () => {
                set({ user: null, isAuthenticated: false });
            },
        }),
        { name: 'auth-storage' }
    )
);