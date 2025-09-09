import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { router, Tabs, usePathname } from 'expo-router';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import COLORS from '../../constants/COLOUR';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const UserTabs = ({ pathname }) => (
  <Tabs initialRouteName="Events" screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="Events" options={{
      tabBarLabel: "Events",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Events" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialCommunityIcons name="calendar-multiple" size={24} color={pathname === "/Events" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="PaymentHistory" options={{
      tabBarLabel: "History",
      headerShown: true,
      headerTitle: "Payment History",
      headerTitleAlign: "center",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/PaymentHistory" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialIcons name="payment" size={24} color={pathname === "/PaymentHistory" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="Profile" options={{
      tabBarLabel: "Profile",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Profile" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <AntDesign name="user" size={24} color={pathname === "/Profile" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="Bookings" options={{
      href: null,
      tabBarLabel: "Bookings",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Bookings" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <AntDesign name="tago" size={24} color={pathname === "/Bookings" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="Home" options={{
      href: null,
      tabBarLabel: "Home",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Home" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialCommunityIcons name="home" size={24} color={pathname === "/Home" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="roomManagement" options={{
      href: null,
      tabBarLabel: "Management",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/roomManagement" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialIcons name="event-note" size={24} color={pathname === "/roomManagement" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="SpaceCompany" options={{
      href: null,
      tabBarLabel: "Event",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/SpaceCompany" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialIcons name="event-note" size={24} color={pathname === "/SpaceCompany" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
  </Tabs>
);

const CompanyTabs = ({ pathname }) => (
  <Tabs initialRouteName="Home" screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="Home" options={{
      tabBarLabel: "Events",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Home" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialCommunityIcons name="calendar-multiple" size={24} color={pathname === "/Home" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="SpaceCompany" options={{
      tabBarLabel: "Space",
      headerShown: true,
      headerTitle: "Add Space",
      headerTitleAlign: "center",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/SpaceCompany" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <FontAwesome5 name="building" size={24} color={pathname === "/SpaceCompany" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="activityCompany" options={{
      tabBarLabel: "Activity",
      headerShown: true,
      headerTitle: "Activity",
      headerTitleAlign: "center",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/activityCompany" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialCommunityIcons name="progress-clock" size={24} color={pathname === "/activityCompany" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />


    <Tabs.Screen name="Profile" options={{
      tabBarLabel: "Account",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Profile" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <AntDesign name="user" size={24} color={pathname === "/Profile" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="Bookings" options={{
      href: null,
      tabBarLabel: "Bookings",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Bookings" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <AntDesign name="tago" size={24} color={pathname === "/Bookings" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="Events" options={{
      href: null,
      tabBarLabel: "Events",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/Events" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialCommunityIcons name="calendar-multiple" size={24} color={pathname === "/Events" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
    <Tabs.Screen name="PaymentHistory" options={{
      href: null,
      tabBarLabel: "History",
      tabBarActiveBackgroundColor: COLORS.primary,
      tabBarLabelStyle: { color: pathname === "/PaymentHistory" ? COLORS.white : COLORS.light_gray },
      tabBarIcon: ({ color }) => (
        <MaterialIcons name="payment" size={24} color={pathname === "/PaymentHistory" ? COLORS.white : COLORS.light_gray} />
      ),
    }} />
  </Tabs>
);


const TabsLayout = () => {
  const [userType, setUserType] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const fetchUserType = async () => {
      const userTypeLocalStorage = await AsyncStorage.getItem('userType');
      if (userTypeLocalStorage === "company") {
        router.replace('/Home')
      }
      setUserType(userTypeLocalStorage);
    };

    fetchUserType();
  }, []);


  if (userType === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={"large"} color={COLORS.primary} />
      </View>
    );
  }

  return userType === "user" ? <UserTabs pathname={pathname} /> : <CompanyTabs pathname={pathname} />;
};

export default TabsLayout;

const styles = StyleSheet.create({
});
