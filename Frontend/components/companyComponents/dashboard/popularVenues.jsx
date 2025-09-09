import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import dynamicSize from '../../dynamicSize';
import COLORS from '../../../app/constants/COLOUR';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';

const PopularVenues = () => {
  
  const conferenceCenters = [
    {
      name: "Capital Vista Convention Hall",
      address: "Rajpath Marg, New Delhi, Delhi 110001",
      price: 4200,
      numberOfEvents: 26
    },
    {
      name: "Skyline Conference Center",
      address: "Sector 62, Noida, Uttar Pradesh 201301",
      price: 3900,
      numberOfEvents: 19
    },
    {
      name: "MetroHub Event Arena",
      address: "DLF Cyber City, Gurugram, Haryana 122002",
      price: 4500,
      numberOfEvents: 32
    }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Popular Venues</Text>
      <Text style={styles.subtitle}>Most booked venues this month</Text>
      <View style={styles.listContainer}>
        {
          conferenceCenters.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.iconContainer}>
                <FontAwesome name="building-o" size={dynamicSize(20)} color="black" />
              </View>
              <View style={styles.detailsContainer}>
                <Text style={styles.venueName}>{item.name}</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={dynamicSize(20)} color="black" />
                  <Text style={styles.address}>{item.address}</Text>
                </View>
              </View>
              <View style={styles.eventInfoContainer}>
                <Text style={styles.eventInfo}>{item.numberOfEvents} events</Text>
                <Text style={styles.eventInfo}>₹ {item.price}</Text>
              </View>
            </View>
          ))
        }
      </View>
    </View>
  );
};

export default PopularVenues;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: dynamicSize(10),
    backgroundColor: COLORS.white,
    padding: dynamicSize(10),
    borderRadius: dynamicSize(5),
  },
  title: {
    fontWeight: "bold",
    fontSize: dynamicSize(16),
  },
  subtitle: {
    fontSize: dynamicSize(12),
    color: COLORS.dark_gray,
  },
  listContainer: {
    marginVertical: dynamicSize(10),
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: dynamicSize(10),
    borderBottomWidth: 1,
    borderColor: COLORS.gray,
  },
  iconContainer: {
    width: "10%",
  },
  detailsContainer: {
    width: "70%",
  },
  venueName: {
    fontSize: dynamicSize(14),
    fontWeight: "bold",
  },
  locationRow: {
    flexDirection: "row",
    paddingTop: dynamicSize(5),
  },
  address: {
    width: "80%",
    fontSize: dynamicSize(12),
  },
  eventInfoContainer: {
    width: "20%",
  },
  eventInfo: {
    fontSize: dynamicSize(12),
  },
});
