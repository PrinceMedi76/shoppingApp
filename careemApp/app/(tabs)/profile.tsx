import { StyleSheet, Text, View,TouchableOpacity,Image,ScrollView, Pressable } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import {router} from 'expo-router'

export default function profile() {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{marginBottom:50}}>
      <View style={{alignItems:"center",justifyContent:"center",marginTop:20,marginBottom:30}}>
        <Image source={require('@/assets/images/savingsPhoto.avif')} style={{width:380,height:170,borderRadius:15}}/>
      </View>
      <View style={{marginLeft:25}}>
        <Text style={{color:"black",fontWeight:"bold",fontSize:20}}>Your account</Text>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <Pressable onPress={()=>router.push("/personal-info")}>
            <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="person-outline" size={25} color="gray"/>
            <Text>Personal Information {'\n'}
              <Text>0506032803</Text>
            </Text>
          </View>
          </Pressable>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="card-outline" size={25} color="gray"/>
            <Text>Cards and accounts
            </Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="location-outline" size={25} color="gray"/>
            <Text>Saved addresses
            </Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="notifications-outline" size={25} color="gray"/>
            <Text>Notifications
            </Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="bag-outline" size={25} color="gray"/>
            <Text>Manage business profile
            </Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
      </View>
      <View style={{marginLeft:25,marginTop:50}}>
        <Text style={{color:"black",fontWeight:"bold",fontSize:20}}>Benefits</Text>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Image source={require('@/assets/images/plusLogo.png')} style={{width:30,height:20,borderRadius:4,marginTop:10}}/>
            <Text>Careem Plus {'\n'}
              <Text style={{color:"teal"}}>Try 60 days free, on us</Text>
            </Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
      </View>
      <View style={{marginLeft:25,marginTop:50}}>
        <Text style={{color:"black",fontWeight:"bold",fontSize:20}}>Support</Text>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="help-circle-outline" size={25} color="gray" style={{}}/>
            <Text>Help</Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="star-outline" size={25} color="gray" style={{}}/>
            <Text>Rate the app</Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="car-outline" size={25} color="gray" style={{}}/>
            <Text>Become a captain</Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
      </View>
      <View style={{marginLeft:25,marginTop:50}}>
        <Text style={{color:"black",fontWeight:"bold",fontSize:20}}>Support</Text>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="globe-outline" size={25} color="gray" style={{}}/>
            <Text>Language {'\n'}<Text>English</Text></Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%",paddingBottom:40,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="location-outline" size={25} color="gray" style={{}}/>
            <Text>City{'\n'}<Text>Using current location</Text></Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
        <View style={{marginTop:25,flexDirection:"row",justifyContent:"space-between",width:"95%"}}>
          <View style={{flexDirection:"row",gap:20}}>
            <Ionicons name="settings-outline" size={25} color="gray" style={{}}/>
            <Text>Settings</Text>
          </View>
          <View>
            <Ionicons name="arrow-forward-outline" size={20} color="gray" style={{}}/>
          </View>
        </View>
      </View>
      <View style={{justifyContent:"center",alignItems:"center",marginTop:40,gap:8}}>
        <Text style={{color:"teal"}}>Terms and Conditions</Text>
        <Text style={{color:"gray"}}>App version 26.23.0 (83532)</Text>
      </View>
    </View>
    </ScrollView>
  )
}

