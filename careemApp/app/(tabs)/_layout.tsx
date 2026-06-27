import { Tabs } from "expo-router"
import { Ionicons } from "@expo/vector-icons"

export default function _layout() {
  return (
    <Tabs screenOptions={{tabBarStyle:{backgroundColor:"#2f583f"}, tabBarActiveTintColor:"white",tabBarInactiveTintColor:"gray"}}>
        <Tabs.Screen  name="index"options={{title:"Home",
            tabBarIcon:({color,size})=>(<Ionicons name="home" size={size} color={color}/>)
        }} />
        <Tabs.Screen name="activities"options={{title:"Activities",
            tabBarIcon:({color,size})=>(<Ionicons name="reader" size={size} color={color}/>)
        }} />
        <Tabs.Screen name="carts"options={{title:"Carts",
            tabBarIcon:({color,size})=>(<Ionicons name="cart" size={size} color={color}/>)
        }} />
        <Tabs.Screen name="profile"options={{title:"Profile",
            tabBarIcon:({color,size})=>(<Ionicons name="person" size={size} color={color}/>)
        }} />
    </Tabs>
  )
}