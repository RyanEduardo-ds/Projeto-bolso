import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    View
} from 'react-native';

import { TouchableOpacity } from 'react-native';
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
            <View style={styles.header}>
                <Text style={styles.title}>Meu Bolso</Text>
<Text style={styles.sub}>Resumo financeiro</Text>
</View>
           <TouchableOpacity>
            <Text>
                Perfil
            </Text>
           </TouchableOpacity>

<BalanceCard balance={50000}/>
<AppButton />
           
        </View>
    );
}

const styles = StyleSheet.create({
  
   container:{flex:1, backgroudColor:'#f8f9fa', padding:24, paddingTop:60},
   header:{ flexDirection: 'row', justifyContent:'space-between', alignItems:'center', paddingVertical:16},
   title:{fontSize:26, fontWeight:'900', color:'#2f3640'},
   sub:{color:'#7f8c8d'},
   row:{flexDirection:'row', marginHorizontal:-4}
   
});