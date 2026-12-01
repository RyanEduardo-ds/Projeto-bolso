
import { Stack } from 'expo-router';
import { AuthProvider } from '../src/context/AuthContext';

export default function RootLayout() {
    return (
        <AuthProvider>
            <Stack>
                <Stack.Screen
                    name="index"
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="register"
                    options={{ title: 'Criar Conta' }}
                />

                <Stack.Screen
                    name="home"
                    options={{ headerShown: false }}
                />
            </Stack>
        </AuthProvider>
    );
}
