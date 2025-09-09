import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Platform, Modal, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { router } from 'expo-router'
import COLORS from '../../constants/COLOUR'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header'
import dynamicSize from '../../../components/dynamicSize'
import { StatusBar } from 'expo-status-bar'
import AntDesign from '@expo/vector-icons/AntDesign';
import { TouchableWithoutFeedback } from 'react-native-web'

const screenHeight = Dimensions.get('window').height;
const dynamicHeight = dynamicSize(50);

const eventsdata = [
  {
    eventType: 'Conference',
    eventName: 'Tech Innovation Summit',
    imageUrl: 'https://www.w3schools.com/w3images/fjords.jpg',
    location: 'San Francisco, CA',
    date: '2025-05-15',
    time: '09:00 AM - 05:00 PM',
    seats: 250,
    description: 'A summit focused on the latest trends in technology and innovation.'
  },
  {
    eventType: 'Webinar',
    eventName: 'AI in Healthcare',
    imageUrl: 'https://www.w3schools.com/w3images/mountains.jpg',
    location: 'Online',
    date: '2025-02-10',
    time: '10:00 AM - 11:30 AM',
    seats: 500,
    description: 'A webinar exploring the impact of Artificial Intelligence in the healthcare sector.'
  },
  {
    eventType: 'Workshop',
    eventName: 'Intro to JavaScript',
    imageUrl: 'https://www.w3schools.com/w3images/lights.jpg',
    location: 'New York, NY',
    date: '2025-03-20',
    time: '02:00 PM - 05:00 PM',
    seats: 30,
    description: 'A hands-on workshop to learn the basics of JavaScript for beginners.'
  },
  {
    eventType: 'Seminar',
    eventName: 'Future of Renewable Energy',
    imageUrl: 'https://www.w3schools.com/w3images/forest.jpg',
    location: 'Los Angeles, CA',
    date: '2025-04-05',
    time: '09:30 AM - 12:00 PM',
    seats: 150,
    description: 'A seminar discussing the future of renewable energy and sustainability.'
  },
  {
    eventType: 'Networking',
    eventName: 'Marketing Professionals Meetup',
    imageUrl: 'https://www.w3schools.com/w3images/rock.jpg',
    location: 'Chicago, IL',
    date: '2025-06-12',
    time: '06:00 PM - 08:00 PM',
    seats: 100,
    description: 'An informal networking event for marketing professionals to meet and share insights.'
  },
  {
    eventType: 'Webinar',
    eventName: 'Cybersecurity Best Practices',
    imageUrl: 'https://www.w3schools.com/w3images/forest.jpg',
    location: 'Online',
    date: '2025-07-01',
    time: '11:00 AM - 01:00 PM',
    seats: 800,
    description: 'A webinar focused on best practices in cybersecurity to protect your business and data.'
  },
  {
    eventType: 'Conference',
    eventName: 'Data Science Expo',
    imageUrl: 'https://www.w3schools.com/w3images/fjords.jpg',
    location: 'Austin, TX',
    date: '2025-08-20',
    time: '08:00 AM - 04:00 PM',
    seats: 500,
    description: 'A conference bringing together data scientists to explore new developments in the field.'
  },
  {
    eventType: 'Workshop',
    eventName: 'Mobile App Development',
    imageUrl: 'https://www.w3schools.com/w3images/lights.jpg',
    location: 'Seattle, WA',
    date: '2025-09-10',
    time: '01:00 PM - 05:00 PM',
    seats: 25,
    description: 'A workshop designed to teach participants how to develop mobile apps using modern technologies.'
  },
  {
    eventType: 'Seminar',
    eventName: 'Sustainability and Business',
    imageUrl: 'https://www.w3schools.com/w3images/rock.jpg',
    location: 'Denver, CO',
    date: '2025-10-15',
    time: '10:00 AM - 12:00 PM',
    seats: 120,
    description: 'A seminar on the integration of sustainability into business practices and its long-term benefits.'
  },
  {
    eventType: 'Networking',
    eventName: 'Startup Entrepreneurs Networking',
    imageUrl: 'https://www.w3schools.com/w3images/mountains.jpg',
    location: 'Miami, FL',
    date: '2025-11-05',
    time: '05:00 PM - 07:00 PM',
    seats: 150,
    description: 'A networking event for startup entrepreneurs to connect, share ideas, and explore opportunities.'
  }
];



const HomeEvent = () => {

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalData, setModalData] = useState("")

  // const data = { heading: "Heading", image: 'https://www.w3schools.com/w3images/mountains.jpg' }

  const ModalComponent = () => {
    return (
      <Modal
        visible={isModalOpen}
        animationType='fade'
        transparent={true}
        onRequestClose={() => setIsModalOpen(false)}
      >
        <TouchableWithoutFeedback onPress={()=>setIsModalOpen(false)}>
        <View style={[styles.container, { backgroundColor: "#000000B3" }]}>
          <View style={{ alignItems: "flex-end", justifyContent: "flex-end", width: "100%" }}>
            <TouchableOpacity onPress={()=>setIsModalOpen(false)} >
              <AntDesign name="closecircleo" size={24} color={COLORS.white} />
            </TouchableOpacity>
          </View>
          <TouchableWithoutFeedback>
          <View style={styles.card}>
            {/* Heading */}
            <Text style={styles.heading}>{modalData?.eventType}</Text>

            {/* Image */}
            <Image source={{ uri: modalData?.imageUrl }} style={styles.image} />

            {/* Description */}
            <Text style={styles.description}>{modalData?.description}</Text>

            {/* Location, Date, Time, Seats */}
            <View style={styles.details}>
              <Text style={styles.detailText}>Location: {modalData?.location}</Text>
              <Text style={styles.detailText}>Date: {modalData?.date}</Text>
              <Text style={styles.detailText}>Time: {modalData?.time}</Text>
              <Text style={styles.detailText}>Seats Available: {modalData?.seats}</Text>
            </View>

            {/* Book Now Button */}
            <TouchableOpacity onPress={() => {
              router.push({
                pathname: `(pages)/[Home]/bookingDetails`,
                params: { id: '123' }
              })
              setIsModalOpen(false)
            }}
              style={styles.button}>
              <Text style={styles.buttonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
          </TouchableWithoutFeedback>
        </View>
        </TouchableWithoutFeedback>

      </Modal>
    )
  }

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.imageUrl }} style={styles.eventImage} />
      <View style={styles.textContainer}>
        <Text style={styles.eventType}>{item.eventType}</Text>
        <Text style={styles.eventName}>{item.eventName}</Text>
        <Text style={styles.eventDate}>{item.date}</Text>
        <Text style={styles.eventLocation}>{item.location}</Text>
      </View>
    </View>
  );

  return (
    <View style={{ height: Platform.OS === 'web' ? '100%' : screenHeight - dynamicHeight, width: "100%" }}>
      {/* <SafeAreaView style={{ flex: 1}}> */}
      <ModalComponent />
      <StatusBar backgroundColor={COLORS.primary} />
      <ScrollView overScrollMode='never' showsVerticalScrollIndicator={false}>
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <View style={{ minWidth: Platform.OS === "web" ? dynamicSize(700) : dynamicSize(350) }}>
            {eventsdata?.map((event) => (
              <TouchableOpacity
                key={event.eventName}
                onPress={() =>
                // router.push({
                //   pathname: `(pages)/[Home]/eventDetails`, 
                //   params: { id: '123' } 
                // })
                {
                  setIsModalOpen(true)
                  setModalData(event)
                }
                }
                style={styles.itemContainer}
              >
                <Image source={{ uri: event.imageUrl }} style={styles.eventImage} />
                <View style={styles.textContainer}>
                  <Text style={styles.eventType}>{event.eventType}</Text>
                  <Text style={styles.eventName}>{event.eventName}</Text>
                  <Text style={styles.eventDate}>{event.date}</Text>
                  <Text style={styles.eventLocation}>{event.location}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
      {/* </SafeAreaView> */}
    </View>
  );
}

export default HomeEvent

const styles = StyleSheet.create({
  searchContainerStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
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
    borderRadius: 10
  },
  itemContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    borderRadius: 10,
    marginVertical: 10
  },
  eventImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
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
  eventDate: {
    fontSize: 12,
    color: '#999',
  },
  eventLocation: {
    fontSize: 12,
    color: '#999',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    // marginTop: Platform.OS=="web"? 0: "-15%"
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
    textAlign: 'left',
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
});
