
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

import { router, useFocusEffect } from 'expo-router';

import BalanceCard from '../../src/components/BalanceCard';
import SummaryCard from '../../src/components/SummaryCard';
import TransactionList from '../../src/components/TransactionList';
import FloatingButton from '../../src/components/FloatingButton';
import AppButton from '../../src/components/AppButton';

import { getCurrentUser } from '../../src/Services/authService';
import { listTransactions } from '../../src/Services/transactionService';
import { generatePdf } from '../../src/Services/reportService';

export default function Home() {
    const [transacoes, setTransacoes] = useState([]);
    const [receitas, setReceitas] = useState(0);
    const [despesas, setDespesas] = useState(0);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    // Busca as transações do usuário logado
    const carregar = useCallback(async () => {
        try {
            const { user, error: userError } = await getCurrentUser();

            if (userError || !user) {
                router.replace('/');
                return;
            }

            const { data, error } = await listTransactions(user.id);

            if (error) {
                Alert.alert('Erro', error.message);
                return;
            }

            const lista = data || [];

            setTransacoes(lista);

            const totalReceitas = lista
                .filter(item => item.tipo === 'receita')
                .reduce((soma, item) => soma + Number(item.valor), 0);

            const totalDespesas = lista
                .filter(item => item.tipo === 'despesa')
                .reduce((soma, item) => soma + Number(item.valor), 0);

            setReceitas(totalReceitas);
            setDespesas(totalDespesas);

        } catch (error) {
            Alert.alert('Erro', 'Não foi possível carregar as transações.');
        } finally {
            setLoading(false);
        }
    }, []);

    // Atualiza os dados quando a tela recebe foco
    useFocusEffect(
        useCallback(() => {
            carregar();
        }, [carregar])
    );

    // Atualização manual
    async function refresh() {
        setRefreshing(true);
        try {
            await carregar();
        } finally {
            setRefreshing(false);
        }
    }

    // Gera o relatório financeiro em PDF
    async function handleGeneratePdf() {
        try {
            await generatePdf(
                transacoes,
                receitas - despesas
            );
        } catch (error) {
            Alert.alert(
                'Erro',
                'Não foi possível gerar o relatório.'
            );
        }
    }

    // Abre a tela de edição da transação
    function edit(item) {
        router.push({
            pathname: '/(APP)/edit-transaction',
            params: { id: String(item.id) }
        });
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Meu Bolso</Text>
                    <Text style={styles.sub}>Resumo financeiro</Text>
                </View>

                <TouchableOpacity
                    onPress={() => router.push('/(APP)/profile')}
                >
                    <Text style={styles.profile}>Perfil</Text>
                </TouchableOpacity>
            </View>

            <BalanceCard balance={receitas - despesas} />

            <AppButton
                title="Gerar relatório PDF"
                onPress={handleGeneratePdf}
            />

            <View style={styles.row}>
                <SummaryCard
                    title="Receitas"
                    value={receitas}
                    type="receita"
                />

                <SummaryCard
                    title="Despesas"
                    value={despesas}
                    type="despesa"
                />
            </View>

            <Text style={styles.section}>
                Últimas transações
            </Text>

            <TransactionList
                data={transacoes}
                onPress={edit}
                refreshing={refreshing}
                onRefresh={refresh}
            />

            <FloatingButton
                onPress={() => router.push('/(APP)/add-transaction')}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        padding: 24,
        paddingTop: 60
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16
    },

    title: {
        fontSize: 26,
        fontWeight: '900',
        color: '#2f3640'
    },

    sub: {
        color: '#7f8c8d'
    },

    profile: {
        color: '#008f72',
        fontWeight: '700'
    },

    row: {
        flexDirection: 'row',
        marginHorizontal: -4
    },

    section: {
        fontSize: 18,
        fontWeight: '800',
        marginVertical: 10
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
});
