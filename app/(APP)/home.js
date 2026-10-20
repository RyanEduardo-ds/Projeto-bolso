import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    View
} from 'react-native';

import AppButton from '../../src/components/AppButton';
import BalanceCard from '../../src/components/BalanceCard';
import { signOut } from '../../src/Services/authService'; // Ajuste o caminho se necessário

export default function Home() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleLogout() {
        try {
            setLoading(true);
            const { error } = await signOut();
            if (error) {
                Alert.alert('Erro', error.message);
                return;
            }
            // Redireciona de volta para o login (ajuste a rota se sua tela de login estiver em outro nível)
            router.replace('/'); 
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>
                    Aqui é a Home
                </Text>

                <Text style={styles.subtitle}>
                    Seja bem-vindo ao painel principal!
                </Text>

                <AppButton
                    title="Sair"
                    loading={loading}
                    onPress={handleLogout}
                />
            </View>
            <BalanceCard balance={50000}></BalanceCard>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#eef7f4'
    },
    card: {
        width: '100%',
        maxWidth: 420,
        alignSelf: 'center',
        backgroundColor: '#ffffff',
        padding: 30,
        borderRadius: 24,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.12,
        shadowRadius: 10
    },
    title: {
        fontSize: 32,
        fontWeight: '900',
        color: '#008f72',
        textAlign: 'center',
        marginBottom: 8
    },
    subtitle: {
        color: '#7f8c8d',
        textAlign: 'center',
        fontSize: 15,
        marginBottom: 30
    }
});