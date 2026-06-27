import { View,Image } from 'react-native'
import { useEffect } from 'react'
import { router } from 'expo-router'
import Animated,{useSharedValue,useAnimatedStyle,withTiming} from "react-native-reanimated"

export default function Splash() {
    const opacity = useSharedValue(0)
    useEffect(()=>{
        opacity  .value = withTiming(1,{duration:1000})
        const timer = setTimeout(()=>{
            router.replace("/auth")
        },2500)
        return ()=> clearTimeout(timer)
    },[])
    const animatedStyle = useAnimatedStyle(()=>({
        transform:[{scale: opacity.value}]
    }))
  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
      <Animated.View style={animatedStyle}>
        <Image source={require('../assets/images/logoH1.png')} style={{width:100,height:100,justifyContent:"center"}}/>
        <Image source={require('../assets/images/logoT1.png')} style={{width:270,height:150}}/>
      </Animated.View>
    </View>
  )
}

