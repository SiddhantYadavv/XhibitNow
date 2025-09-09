import React from 'react'
import { Provider } from 'react-redux';
import { Stack } from 'expo-router'
import store from "../redux/store"
import COLORS from './constants/COLOUR';
import { Toaster } from 'sonner-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { NotificationProvider } from '../context/NotificationContext';
import * as Notifications from "expo-notifications";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query"

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

const queryClient = new QueryClient();


const RootLayout = () => {
  
  return (
    <Provider store={store}>
        <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView>
        <PaperProvider>
          <NotificationProvider>
          <Stack screenOptions={{ animation: "ios_from_right" }}>
            {/* <Stack.Screen name="splash/splash"/> */}
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)/signup" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)/forgotPassword" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)/otpVerify" options={{ headerShown: false }} />

            <Stack.Screen name="(insideApp)" options={{ headerShown: false }} />
            {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}

            <Stack.Screen name="(pages)/[Home]/[id]" options={{ headerShown: true, headerTitle: "Event", headerTitleAlign: "center", headerTintColor: COLORS.white, headerStyle: { backgroundColor: COLORS.primary } }} />
            <Stack.Screen name="(pages)/[Home]/eventDetails" options={{ headerShown: true, headerTitle: "More info", headerTitleAlign: "center", headerTintColor: COLORS.white, headerStyle: { backgroundColor: COLORS.primary } }} />
            <Stack.Screen name="(pages)/[Home]/bookingDetails" options={{ headerShown: true, headerTitle: "Booking details", headerTitleAlign: "center", headerTintColor: COLORS.white, headerStyle: { backgroundColor: COLORS.primary } }} />

            <Stack.Screen name="(pages)/Events/EventDetails" options={{ headerShown: true, headerTitle: "View details", headerTitleAlign: "center", headerTintColor: COLORS.black, headerStyle: { backgroundColor: COLORS.white } }} />
            <Stack.Screen name="(pages)/Events/PayNow" options={{ headerShown: false, headerTitle: "Booking details", headerTitleAlign: "center", headerTintColor: COLORS.white, headerStyle: { backgroundColor: COLORS.primary } }} />
            
            <Stack.Screen name="(pages)/Company/Activity/activityPage" options={{ headerShown: false, headerTitle: "Activity", headerTitleAlign: "center", headerTintColor: COLORS.black, headerStyle: { backgroundColor: COLORS.white } }} />


            <Stack.Screen name="(pages)/Profile/editProfile" options={{ headerShown: false, headerTitle: "Edit Profile", headerTitleAlign: "center" }} />

            <Stack.Screen name="(company)/RoomManagement" options={{ headerShown: true, headerTitle: "Room Management", headerTitleAlign: "center" }} />

            <Stack.Screen name="(pages)/Company/createEvent" options={{ headerShown: true, headerTitle: "Create new event", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/viewEvents" options={{ headerShown: true, headerTitle: "Events", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/viewEventsDetails" options={{ headerShown: true, headerTitle: "View Events", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/registerExibitor" options={{ headerShown: true, headerTitle: "Continue as exhibitor", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/availableRooms" options={{ headerShown: true, headerTitle: "Available Rooms", headerTitleAlign: "center" }} />
            {/* <Stack.Screen name="(tabs)/roomManagement" options={{ headerShown: true, headerTitle: "Room Management", headerTitleAlign: "center" }} /> */}
            <Stack.Screen name="(pages)/Company/notifications" options={{ headerShown: true, headerTitle: "Notifications", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/Account/notificationSettings" options={{ headerShown: true, headerTitle: "Notification Settings", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/Account/privacySettings" options={{ headerShown: true, headerTitle: "Privacy Settings", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/Account/helpAndSupport" options={{ headerShown: true, headerTitle: "Help & Support", headerTitleAlign: "center" }} />
            <Stack.Screen name="(pages)/Company/Account/Payment/paymentDetails" options={{ headerShown: true, headerTitle: "Payment Details", headerTitleAlign: "center" }} />
            {/* <Stack.Screen name="(pages)/Company/Account/Refer&Earn/refer&Earn" options={{ headerShown: true, headerTitle: "Refer & Earn", headerTitleAlign: "center" }} /> */}
            <Stack.Screen name="(pages)/Company/Account/HelpAndSupport/Chat" options={{ headerShown: true, headerTitle: "Chat", headerTitleAlign: "center" }} />


            {/* <Stack.Screen name="(insideApp)/home/index" options={{ headerShown: false }} /> */}
          </Stack>
          </NotificationProvider>
          <Toaster />
        </PaperProvider>
      </GestureHandlerRootView>
      </QueryClientProvider>
    </Provider>
  )
}

export default RootLayout