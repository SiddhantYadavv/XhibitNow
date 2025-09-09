import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import dynamicSize from '../../dynamicSize'
import COLORS from '../../../app/constants/COLOUR'
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';

const EventDetails = () => {
  return (
    <View>
      <Text style={styles.heading}>Event Information</Text>
      <Text style={styles.subHeading}>Review the event detail before procedding</Text>
      <Image source={{ uri: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' }}
        style={styles.upcomingEventImage} />
      <View style={{ borderBottomWidth: 1, borderColor: COLORS.lighter_gray, paddingBottom: dynamicSize(10) }}>
        <View style={[styles.rowClass, { justifyContent: "space-between", paddingTop: dynamicSize(10) }]}>
          <View style={[styles.rowClass, { width: "60%" }]}>
            <AntDesign name="calendar" size={dynamicSize(20)} color="black" />
            <View>
              <Text style={{ fontSize: dynamicSize(14), marginLeft: dynamicSize(5) }}>Date</Text>
              <Text style={{ fontSize: dynamicSize(12), color: COLORS.dark_gray }}>03/03/2025</Text>
            </View>
          </View>
          <View style={[styles.rowClass, { width: "40%" }]}>
            <AntDesign name="clockcircleo" size={dynamicSize(20)} color="black" />
            <View>
              <Text style={{ fontSize: dynamicSize(14), marginLeft: dynamicSize(5) }}>Time</Text>
              <Text style={{ fontSize: dynamicSize(12), color: COLORS.dark_gray }}>08:00 am to 02:00 pm</Text>
            </View>
          </View>
        </View>
        <View style={[styles.rowClass, { justifyContent: "space-between", paddingTop: dynamicSize(10) }]}>
          <View style={[styles.rowClass, { width: "60%" }]}>
            <Ionicons name="location-outline" size={dynamicSize(20)} color="black" />
            <View>
              <Text style={{ fontSize: dynamicSize(14), marginLeft: dynamicSize(5) }}>Venue</Text>
              <Text style={{ fontSize: dynamicSize(12), color: COLORS.dark_gray }}>Main conference hall</Text>
            </View>
          </View>
          <View style={[styles.rowClass, { width: "40%" }]}>
            <Feather name="users" size={dynamicSize(20)} color="black" />
            <View>
              <Text style={{ fontSize: dynamicSize(14), marginLeft: dynamicSize(5) }}>Capacity</Text>
              <Text style={{ fontSize: dynamicSize(12), color: COLORS.dark_gray }}>30/50</Text>
            </View>
          </View>
        </View>
      </View>
      <Text style={{ marginTop: dynamicSize(10), fontSize: dynamicSize(16), fontWeight: "bold" }}>Select Quantity</Text>
      <View style={{ flexDirection: "row", paddingTop: dynamicSize(10), borderBottomWidth: 1, borderColor: COLORS.lighter_gray, paddingBottom: dynamicSize(10) }}>
        <TouchableOpacity style={{ borderWidth: 2, paddingVertical: dynamicSize(5), paddingHorizontal: dynamicSize(10), borderColor: COLORS.gray, borderRadius: dynamicSize(5) }}>
          <Text style={{ color: COLORS.light_gray }}>-</Text>
        </TouchableOpacity>
        <View style={{ justifyContent: "center", alignItems: "center", paddingHorizontal: dynamicSize(10), backgroundColor: COLORS.white }}>
          <Text style={{ fontSize: dynamicSize(16) }}>1</Text>
        </View>
        <TouchableOpacity style={{ borderWidth: 2, paddingVertical: dynamicSize(5), paddingHorizontal: dynamicSize(10), borderColor: COLORS.gray, borderRadius: dynamicSize(5) }}>
          <Text style={{ color: COLORS.light_gray }}>+</Text>
        </TouchableOpacity>
        <View style={{ justifyContent: "center", alignItems: "center", paddingLeft: dynamicSize(10) }}>
          <Text style={{ color: COLORS.light_gray }}>$ 500 per ticket</Text>
        </View>
      </View>

      <View>
        <Text style={{ fontSize: dynamicSize(16), fontWeight: "bold", paddingTop: dynamicSize(10) }}>Available discounts</Text>
        <View style={{ backgroundColor: COLORS.lighter_gray, borderRadius: dynamicSize(5), borderWidth: 1, borderColor: COLORS.gray, padding: dynamicSize(5), marginTop: dynamicSize(10), flexDirection: 'row', justifyContent: "space-between", paddingHorizontal: dynamicSize(10) }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="ticket-outline" size={dynamicSize(20)} color="black" />
            <Text style={{ paddingLeft: dynamicSize(10) }}>Early 10</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text>10% Off</Text>
            <TouchableOpacity>
              <Ionicons name="copy-outline" style={{ paddingLeft: dynamicSize(10) }} size={dynamicSize(20)} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ backgroundColor: COLORS.lighter_gray, borderRadius: dynamicSize(5), borderWidth: 1, borderColor: COLORS.gray, padding: dynamicSize(5), marginTop: dynamicSize(10), flexDirection: 'row', justifyContent: "space-between", paddingHorizontal: dynamicSize(10) }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="ticket-outline" size={dynamicSize(20)} color="black" />
            <Text style={{ paddingLeft: dynamicSize(10) }}>Group 20</Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text>20% Off</Text>
            <TouchableOpacity>
              <Ionicons name="copy-outline" style={{ paddingLeft: dynamicSize(10) }} size={dynamicSize(20)} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={{borderRadius:dynamicSize(5),marginTop:dynamicSize(10),backgroundColor:COLORS.primary,width:"100%",paddingVertical:dynamicSize(10)}}>
          <Text style={{textAlign:"center",color:COLORS.white,fontWeight:"bold"}}>Continue to attendee info</Text>
        </TouchableOpacity>
      </View>

    </View>
  )
}

export default EventDetails

const styles = StyleSheet.create({
  heading: {
    fontSize: dynamicSize(16),
    fontWeight: "bold",
    paddingTop: dynamicSize(10)
  },
  subHeading: {
    fontSize: dynamicSize(12),
    paddingTop: dynamicSize(10),
    color: COLORS.dark_gray
  },
  upcomingEventImage: {
    height: dynamicSize(200),
    width: "100%",
    borderRadius: dynamicSize(10),
    marginTop: dynamicSize(10)
  },
  rowClass: {
    flexDirection: "row"
  }
})