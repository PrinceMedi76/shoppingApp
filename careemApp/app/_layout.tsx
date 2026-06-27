import { Stack } from "expo-router";
import Toast from "react-native-toast-message";
import * as Notifications from 'expo-notifications'
import { useEffect } from "react";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
})
export default function RootLayout() {
  useEffect(()=>{
    Notifications.requestPermissionsAsync()
  },[])
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="auth"/>
        <Stack.Screen name="(tabs)"/>
        <Stack.Screen name="personal-info" options={{
          presentation:"modal",
          title:"Personal Information"
        }}/>
        <Toast />
      </Stack>
    </>
  );
}
