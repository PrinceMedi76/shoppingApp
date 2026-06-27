import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

export default function PersonalInfo() {
  return (
    <View style={{flex:1,padding:20,backgroundColor:"#f0efef",position:"relative"}}>
      <View style={{backgroundColor:"#918e8e",position:"absolute",left:10,top:20,borderRadius:"30%",padding:2}}>
        <Button color="black"  title="Back" onPress={()=>router.back()}/>
      </View>
    </View>
  )
}
