import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity, Platform } from 'react-native';
import React from 'react';
import COLORS from '../../constants/COLOUR';
import dynamicSize from '../../../components/dynamicSize';

const eventData = {
  id: '12345',
  eventName:"Javascript",
  eventImageUrl: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?crop=entropy&cs=tinysrgb&fit=max&ixid=MnwzNjk0OXwwfDF8c2VhY2h8Mnx8Y29kaW5nfGVufDB8fHx8fDE2ODkwNzYwMzg&ixlib=rb-1.2.1&q=80&w=400',
  eventDetails: 'Learn the latest trends in JavaScript development. Hands-on experience with the newest frameworks.',
  location: 'San Francisco, CA',
  date: '2025-05-15',
  time: '10:00 AM',
  hours: '4 Hours',
  mobileNumber: '+1234567890',
  status: 'Available',
};

const bookingDetails = () => {
  return (
    <ScrollView>
        <View style={{ justifyContent: "center", alignItems: "center" }}>
        <View style={{ minWidth: dynamicSize(400),maxWidth:dynamicSize(600) }}>
      <View style={styles.container}>

        <View style={[styles.card,{flexDirection:"row"}]}>
          <View style={styles.cardLeft}>
            <Image source={{ uri: eventData.eventImageUrl }} style={styles.eventImage} />
          </View>
          <View style={styles.cardRight}>
            <Text style={styles.eventName}>{eventData.eventName}</Text> 
            <Text style={styles.eventLocation}>{eventData.location}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.eventDetailsTitle}>Event Details</Text>
          <Text style={styles.eventDetails}>Description: {eventData.eventDetails}</Text>
          <Text style={styles.eventDetails}>Date: {eventData.date}</Text>
          <Text style={styles.eventDetails}>Time: {eventData.time}</Text>
          <Text style={styles.eventDetails}>Duration: {eventData.hours}</Text>
          <Text style={styles.eventDetails}>Contact: {eventData.mobileNumber}</Text>
          <Text style={styles.eventDetails}>Status: {eventData.status}</Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button,{backgroundColor:COLORS.primary}]}>
              <Text style={styles.buttonText}>Ok</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button,{borderColor:COLORS.primary,borderWidth:1}]}>
              <Text style={[styles.buttonText,{color:COLORS.primary}]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
          </View>
        </View>

      </View>
    </ScrollView>
  );
};

export default bookingDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  cardLeft: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardRight: {
    flex: 2,
    paddingLeft: 10,
  },
  eventImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  eventName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  eventLocation: {
    fontSize: 14,
    color: '#777',
  },
  eventDetailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  eventDetails: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    // backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: '48%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
