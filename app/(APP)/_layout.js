import {Stack} from 'expo-router'

export default function Applayout(){

    return(
        <Stack>
            <Stack.screen name="home" options={{headerShown:false}}/>
        </Stack>
    )
}