
import { Stack, router, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { useAuth } from '../../src/context/AuthContext';

export default function AppLayout() {
    const { session, loading } = useAuth();
    const segments = useSegments();

    useEffect(() => {
        if (loading) return;

        const inProtected = segments[0] === '(APP)';

        if (!session && inProtected) {
            router.replace('/');
        }

        if (session && !inProtected) {
            router.replace('/(APP)/home');
        }
    }, [session, loading, segments]);

    if (loading) return null;

    return (
        <Stack>
            <Stack.Screen
                name="home"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="add-transaction"
                options={{ title: 'Nova transação' }}
            />

            <Stack.Screen
                name="edit-transaction"
                options={{ title: 'Editar transação' }}
            />

            <Stack.Screen
                name="profile"
                options={{ title: 'Meu perfil' }}
            />
        </Stack>
    );
}
