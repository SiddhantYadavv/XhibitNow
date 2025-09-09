import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import COLORS from '../app/constants/COLOUR'
import logo from "../assets/test.png"
import dynamicSize from "./dynamicSize"
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, useNavigation } from 'expo-router'


const Header = () => {
  const navigation = useNavigation()

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.headerContainer}>
        <View>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Ionicons name="menu" size={30} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity>
            <Ionicons name="search" size={dynamicSize(22)} color="black" />
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>router.navigate({pathname:"(pages)/Company/notifications"})}>
            <AntDesign name="bells" size={dynamicSize(22)} style={{ marginLeft: dynamicSize(10) }} color="black" />
          </TouchableOpacity>
          <TouchableOpacity >
            <AntDesign name="user" size={dynamicSize(22)} style={{ marginLeft: dynamicSize(10) }} color="black" />
          </TouchableOpacity>
        </View>
      </View>
      <Image source={logo} style={styles.userImg} />
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    height: dynamicSize(50),
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: dynamicSize(10),
    backgroundColor: COLORS.white,
    position: "relative"
  },
  textClass: {
    color: COLORS.primary,
  },
  userImg: {
    borderRadius: 40,
    height: 40,
    width: 40,
    position: "absolute",
    left: "45%"
  }
})