import { Text, styleSheet } from "react-native";
import { formatCurrency } from "../utils/format";
import AppCard from "./AppCard";

export default function BalanceCard({balance}){
    return(
        <AppCard style={styleSheet.card}>
             <Text style={styles.label}>Saldo atual</Text>
            <Text style={styles.value}>{formatCurrency(balance)}</Text>
        </AppCard>
    )
}

const styles = styleSheet.create({
    card:{backgroundColor:'#2f3640'},
    label:{color:'#dcdde1'},
    value:{color: '#fff', fontSize:30,
    fontWeight:'900', marginTop:6
    }
})