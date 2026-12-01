
import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        async function loadSession() {
            try {
                const { data, error } = await supabase.auth.getSession();

                if (error) {
                    console.error('Erro ao verificar sessão:', error);
                    return;
                }

                if (mounted) {
                    setSession(data.session);
                }

            } catch (error) {
                console.error('Erro na autenticação:', error);

            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }

        loadSession();

        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange((_event, newSession) => {
            if (mounted) {
                setSession(newSession);
            }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ session, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
