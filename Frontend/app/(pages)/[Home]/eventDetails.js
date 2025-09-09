import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { router, useLocalSearchParams, useRouter } from 'expo-router'
import dynamicSize from '../../../components/dynamicSize';
import COLORS from '../../constants/COLOUR';

const rs = () => {
  const  query = useLocalSearchParams();
  // const { id } = query;
  // console.log("ccccc",query)
  const data = {
    heading: 'Tech Conference 2025',
    image: 'https://images.pexels.com/photos/1181351/pexels-photo-1181351.jpeg',
    description: 'Join us for the most exciting tech conference where innovation meets the future.',
    location: 'Silicon Valley, CA',
    date: '2025-03-20',
    time: '10:00 AM',
    seats: '500',
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
    <View style={styles.card}>
      {/* Heading */}
      <Text style={styles.heading}>{data.heading}</Text>

      {/* Image */}
      <Image source={{ uri: data.image }} style={styles.image} />

      {/* Description */}
      <Text style={styles.description}>{data.description}</Text>

      {/* Location, Date, Time, Seats */}
      <View style={styles.details}>
        <Text style={styles.detailText}>Location: {data.location}</Text>
        <Text style={styles.detailText}>Date: {data.date}</Text>
        <Text style={styles.detailText}>Time: {data.time}</Text>
        <Text style={styles.detailText}>Seats Available: {data.seats}</Text>
      </View>

      {/* Book Now Button */}
      <TouchableOpacity onPress={() => 
                      router.push({
                        pathname: `(pages)/[Home]/bookingDetails`, 
                        params: { id: '123' }
                      })}
                      style={styles.button}>
        <Text style={styles.buttonText}>Book Now</Text>
      </TouchableOpacity>
    </View>
  </ScrollView>
  );
};


export default rs

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    marginTop: Platform.OS=="web"? 0: "-15%"
  },
  card: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
    color: '#555',
  },
  details: {
    marginBottom: 20,
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: 'flex-end',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
})