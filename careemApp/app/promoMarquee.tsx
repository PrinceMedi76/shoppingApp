import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextTicker from "react-native-text-ticker"

export default function PromoMarquee() {
  return (
    <TextTicker style={{fontSize:20,fontWeight:"500",color:"red"}} 
    duration={5000} loop bounce={true} repeatSpacer={40} 
    marqueeDelay={1000}>
        🚚 Free Delivery On Every Purchase more than $ 150. Dont Miss out this Promo @ Members Only
    </TextTicker>
  )
}
