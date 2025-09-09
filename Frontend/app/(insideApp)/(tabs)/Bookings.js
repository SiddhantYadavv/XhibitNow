import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../components/Header';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import COLORS from '../../constants/COLOUR';
import { StatusBar } from 'expo-status-bar';
import dynamicSize from '../../../components/dynamicSize';

const Bookings = () => {
  const bookingStatus = ['All', 'Booked', 'Pending', 'Refunded'];
  const [selectedTab, setSelectedTab] = useState("All")

  return (
    <ScrollView showsVerticalScrollIndicator={false} overScrollMode='never' contentContainerStyle={styles.scrollView}>
      <StatusBar backgroundColor={COLORS.white} hidden={false}/>
      <SafeAreaView>
      <View style={styles.filterMenu}>
        {bookingStatus.map((item, index) => {
          return (
            <TouchableOpacity onPress={() => setSelectedTab(item)} key={index} style={styles.filterItem}>
              <Text style={selectedTab === item ? styles.activeText : styles.filterText}>{item}</Text>
            </TouchableOpacity>
          )
        })}
      </View>

      <View style={styles.justifyAndAlignCenter}>
        <View style={{ minWidth: Platform.OS === "web" ? dynamicSize(700) : dynamicSize(350) }}>
          {[...Array(10)].map((_, i) => (
            <View key={i} style={styles.card}>
              <View style={styles.upperCard}>
                <View style={styles.imageContainer}>
                  <Image style={styles.cardImage}
                    source={{ uri: "https://images.pexels.com/photos/1181351/pexels-photo-1181351.jpeg" }} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.roomTitle}>Conference meeting rooms</Text>
                  <Text style={styles.roomBooking}>Booking room :07</Text>
                  <View style={styles.calendarContainer}>
                    <FontAwesome name="calendar" size={15} color={COLORS.dark_gray} />
                    <Text style={styles.calendarText}>22-11-2024</Text>
                  </View>
                </View>
                <View style={styles.statusContainer}>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>Booked</Text>
                  </View>
                </View>
              </View>

              <View style={styles.middleCard}>
                <View style={styles.locationContainer}>
                  <View style={styles.locationRow}>
                    <EvilIcons name="location" size={24} color="black" />
                    <Text style={styles.locationText}>Location</Text>
                  </View>
                  <Text style={styles.locationDetails}>123, MG Road, Kormangla, Bengaluru, Karnataka - 560095, India</Text>
                </View>
                <View style={styles.timeContainer}>
                  <View style={styles.timeRow}>
                    <EvilIcons name="clock" size={24} color="black" />
                    <Text style={styles.timeText}>Meeting Start</Text>
                  </View>
                  <Text style={styles.timeDetails}>09:00 AM</Text>
                </View>
              </View>

              <View style={styles.lowerCard}>
                <Text style={styles.priceText}>RS 1500.00</Text>
                <TouchableOpacity style={styles.viewDetailsButton}>
                  <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
    </ScrollView>
  );
};

export default Bookings;

const styles = StyleSheet.create({
  justifyAndAlignCenter:{
      justifyContent: "center",
    alignItems: "center"
  },
  scrollView: {
    marginBottom: 50,
    paddingBottom: 10
  },
  filterMenu: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    backgroundColor: "white",
    padding: 10
  },
  filterItem: {
    padding: 5,
  },
  filterText: {
    fontSize: 14,
    color: COLORS.dark_gray,
  },
  activeText: {
    fontSize: 14,
    color: COLORS.primary,
    borderBottomWidth: 1,
    paddingBottom: 5,
    borderBottomColor: COLORS.primary,
    marginBottom: -8
  },
  card: {
    marginTop: 15,
    marginHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  cardImage: {
    width: "100%",
    height: 70,
    resizeMode: 'cover',
    borderRadius: 10
  },
  upperCard: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingVertical: 10
  },
  imageContainer: {
    width: "25%",
  },
  textContainer: {
    width: "40%",
  },
  roomTitle: {
    fontWeight: "900",
    color: COLORS.dark_gray
  },
  roomBooking: {
    color: COLORS.dark_gray,
    fontSize: 12
  },
  calendarContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  calendarText: {
    color: COLORS.dark_gray,
    fontSize: 12,
    marginLeft: 2
  },
  statusContainer: {},
  statusBadge: {
    backgroundColor: "#00808050",
    borderRadius: 5
  },
  statusText: {
    fontWeight: "900",
    color: COLORS.primary,
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 5,
    paddingHorizontal: 10
  },
  middleCard: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingVertical: 10,
    width: "100%",
    borderBottomWidth: 1,
    borderColor: COLORS.gray
  },
  locationContainer: {
    width: "50%",
    borderColor: COLORS.gray,
    borderRightWidth: 1
  },
  locationRow: {
    flexDirection: "row",
    paddingLeft: 10
  },
  locationText: {
    marginLeft: 5,
    fontSize: 12
  },
  locationDetails: {
    paddingHorizontal: 5,
    fontSize: 12
  },
  timeContainer: {
    width: "50%"
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 10,
    marginBottom: 10
  },
  timeText: {
    marginLeft: 5,
    fontSize: 12
  },
  timeDetails: {
    paddingHorizontal: 5,
    fontSize: 12,
    textAlign: "center"
  },
  lowerCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    alignItems: "center",
    width: "100%",
  },
  priceText: {
    color: COLORS.black,
    fontWeight: "bold"
  },
  viewDetailsButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 5
  },
  viewDetailsText: {
    color: COLORS.white,
    fontWeight: "bold"
  },
});
