import { ActivityIndicator, Text, View } from 'react-native'
import { useRouter } from 'expo-router'
import * as LocalAuthentication from 'expo-local-authentication'
import { useEffect, useState } from 'react'

export default function Auth() {
    const [msg,setMsg] = useState('Preparing authentication...')
    const [authenticated,setAuthenticated] = useState(false)
    const router = useRouter()
    useEffect(()=>{
      const authenticate = async ()=>{
        try{
          const result = await LocalAuthentication.authenticateAsync({
            promptMessage: "🆔",
            cancelLabel:"Cancel",
            fallbackLabel: "Face ID",
            disableDeviceFallback:false,
          })
          if(result.success){
            setAuthenticated(true)
            setMsg("Welcome Back!")
            setTimeout(()=>{
              router.replace('/(tabs)')
            },2000)
            setMsg('Authentication Successful') 
          }
        }catch(err){
          // ignore or handle authentication error
          console.log(err)
        }
      }
      authenticate()
    },[])
  return (
    <View style={{flex:1,justifyContent:"center", alignItems:"center",backgroundColor:"Blue"}}>
      <ActivityIndicator size="large"/>
      <Text style={{fontWeight:"bold"}}>{msg}</Text>
    </View>
  )
}
