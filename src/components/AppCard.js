import { View, styleSheet } from "react-native";

export default function AppCard({children, style}){
    return(
        <View style={styles.card, style}>{children}</View>
    )
}

const styles = styleSheet.create({
    card:{
        BackgroundColor: 'fff',
        borderRadius:16,
        marginBottom:16
    }
})