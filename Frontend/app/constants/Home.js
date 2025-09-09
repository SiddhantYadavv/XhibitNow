import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Platform } from 'react-native';
import React from 'react';
import { router, useNavigation } from 'expo-router';
import COLORS from './COLOUR';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import dynamicSize from '../../components/dynamicSize';

const eventsData = [
  { 
    eventType: 'Conference', 
    eventName: 'Tech Innovation Summit',
    image: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  { 
    eventType: 'Webinar', 
    eventName: 'AI in Healthcare',
    image: 'https://images.pexels.com/photos/8547398/pexels-photo-8547398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' 
  },
  { 
    eventType: 'Conference', 
    eventName: 'Tech Innovation Summit',
    image: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  { 
    eventType: 'Webinar', 
    eventName: 'AI in Healthcare',
    image: 'https://images.pexels.com/photos/8547398/pexels-photo-8547398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' 
  },
];

const Home = () => {
  const navigation = useNavigation();

  return (
    <View style={{flex:1}}>
      <SafeAreaView style={{flex: 1}}>
          <Header />
        <ScrollView overScrollMode='never' showsVerticalScrollIndicator={false}>

          <View style={styles.searchContainerStyle}>
            <TextInput placeholder='Search' style={styles.searchStyle} />
            <TouchableOpacity style={styles.searchButtonStyle}>
              <Text style={{ color: COLORS.primary }}>Search</Text>
            </TouchableOpacity>
          </View>
          <View style={{justifyContent:"center",alignItems:"center",}}>

          {eventsData.map((event, index) => (
            <TouchableOpacity 
              onPress={() => router.navigate({pathname:"(pages)/[Home]/[id]"})} 
              style={[styles.cardContainer,{maxWidth:400}]} 
              key={index}
            >
              <Image source={{ uri: event.image }} style={styles.eventImage} />
              <View style={styles.textContainer}>
                <Text style={styles.eventType}>{event.eventType}</Text>
                <Text style={styles.eventName}>{event.eventName}</Text>
              </View>
            </TouchableOpacity>
          ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  searchContainerStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  searchStyle: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    margin: dynamicSize(10),
    borderRadius: 10,
    padding: dynamicSize(10),
    width: "70%",
  },
  searchButtonStyle: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    width: "20%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: dynamicSize(10),
    borderRadius: 10,
  },
  cardContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    margin: dynamicSize(10),
    overflow: 'hidden',
    backgroundColor: 'white',
    width: '90%', // Ensures the card spans full width
  },
  eventImage: {
    width: '100%', // Takes up 90% of the container width
    height: 200, // Set a fixed height for the image
    alignSelf: 'center', // Centers the image horizontally
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  textContainer: {
    padding: 15,
    justifyContent: 'center',
  },
  eventType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  eventName: {
    fontSize: 14,
    color: '#666',
  },
});