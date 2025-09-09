import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import dynamicSize from '../../../components/dynamicSize'
import COLORS from '../../constants/COLOUR'
import { ScrollView } from 'react-native'
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import Feather from '@expo/vector-icons/Feather';

const HeaderComponent = ({ scrollData, tabsData, selectedTab, setSelectedTab }) => {
  return (
    <View>

      <View style={styles.headingContainer}>
        <View style={styles.headingLeft}>
          <Text style={styles.headingText}>Rooms Available</Text>
          <Text style={styles.subheadingText}>Manage and monitor all rooms in one place</Text>
        </View>
        <View style={styles.headingRight}>
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add room</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView overScrollMode='never' horizontal showsHorizontalScrollIndicator={false}>
        {scrollData.map((item, index) => {
          return (
            <View key={index} style={styles.scrollBox}>
              <Text style={styles.scrollHeading}>{item.heading}</Text>
              <Text style={styles.scrollNum}>{item.num}</Text>
              <Text style={styles.scrollDesc}>{item.desc}</Text>
            </View>
          )
        })}
      </ScrollView>

      <View style={styles.tabsContainer}>
        {tabsData.map((item, index) => {
          return (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedTab(item)}
              style={[styles.tabItem, { backgroundColor: selectedTab === item ? COLORS.white : COLORS.lighter_gray }]}
            >
              <Text style={[styles.tabText, { color: selectedTab === item ? COLORS.black : COLORS.dark_gray, fontWeight: selectedTab === item ? "bold" : "500" }]}>{item}</Text>
            </TouchableOpacity>
          )
        })}
      </View>

    </View>
  )
}

const RenderData = ({ item }) => {
  return (
    <View style={styles.renderDataContainer}>
      <View style={styles.renderDataImageWrapper}>
        <Image source={{ uri: item.imageUrl }} style={styles.renderDataImage} />
        <Text
          style={[
            styles.renderDataStatus,
            {
              color: item.availabilityStatus === 'Available' ? 'green' : 'red',
              borderColor: item.availabilityStatus === 'Available' ? 'green' : 'red',
            },
          ]}
        >
          {item.availabilityStatus}
        </Text>
      </View>

      <View style={styles.renderDataContent}>
        <View style={styles.renderDataHeader}>
          <View style={styles.renderDataNameWrapper}>
            <Text style={styles.renderDataName}>{item.name}</Text>
          </View>

          <View style={styles.renderDataIcons}>
            <TouchableOpacity>
              {item.isLiked ? (
                <AntDesign name="heart" size={dynamicSize(20)} color={COLORS.red} />
              ) : (
                <AntDesign name="hearto" size={dynamicSize(20)} color={COLORS.primary} />
              )}
            </TouchableOpacity>
            <TouchableOpacity>
              {item.isBookmarked ? (
                <FontAwesome name="bookmark" size={dynamicSize(20)} color={COLORS.primary} />
              ) : (
                <FontAwesome name="bookmark-o" size={dynamicSize(20)} color={COLORS.primary} />
              )}
            </TouchableOpacity>
            <TouchableOpacity>
              <MaterialCommunityIcons name="share-all-outline" size={dynamicSize(24)} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.renderDataRow}>
          <EvilIcons name="location" size={dynamicSize(24)} color={COLORS.black} />
          <Text style={styles.renderDataText}>{item.address}</Text>
        </View>

        <View style={styles.renderDataRow}>
          <Feather name="users" size={dynamicSize(16)} color={COLORS.black} />
          <Text style={styles.renderDataText}> Capacity {item.capacity} people</Text>
        </View>

        <View style={styles.renderDataRow}>
          <FontAwesome name="calendar" size={dynamicSize(16)} color="black" />
          <Text style={styles.renderDataText}> {item.date} | {item.Time}</Text>
        </View>

        <View style={styles.renderDataButtonWrapper}>
          <TouchableOpacity style={styles.renderDataButton}>
            <Text style={styles.renderDataButtonText}>View</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const AvailableRooms = () => {

  const [selectedTab, setSelectedTab] = useState("All Room");


  const scrollData = [
    {
      heading: "Total Rooms",
      num: "30",
      desc: "Across all categories"
    },
    {
      heading: "Utilization rate",
      num: "65%",
      desc: "15% up from last week"
    },
    {
      heading: "Booking Today",
      num: "45",
      desc: "8%"
    },
    {
      heading: "Currently Occupied",
      num: "16",
      desc: "75% occupancy rate"
    }
  ]

  const tabsData = [
    "All Room",
    "Training",
    "Meeting",
    "Conference"

  ]

  const roomsData = [
    {
      name: "The Grand Ballroom",
      address: "Vasant Kunj, New Delhi",
      capacity: 300,
      date: "2025-05-20",
      Time: "18:00",
      isLiked: false,
      isBookmarked: true,
      availabilityStatus: "Available",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "Sky Lounge Connaught",
      address: "Connaught Place, New Delhi",
      capacity: 120,
      date: "2025-04-22",
      Time: "20:00",
      isLiked: true,
      isBookmarked: false,
      availabilityStatus: "Occupied",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "CyberHub Social",
      address: "Cyber City, Gurugram",
      capacity: 200,
      date: "2025-04-18",
      Time: "19:30",
      isLiked: true,
      isBookmarked: true,
      availabilityStatus: "Maintenance",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "DLF Avenue Hall",
      address: "Saket, New Delhi",
      capacity: 250,
      date: "2025-05-01",
      Time: "17:00",
      isLiked: false,
      isBookmarked: false,
      availabilityStatus: "Available",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "Noida Expo Centre",
      address: "Sector 62, Noida",
      capacity: 1000,
      date: "2025-06-10",
      Time: "10:00",
      isLiked: true,
      isBookmarked: true,
      availabilityStatus: "Occupied",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "Kingdom of Dreams",
      address: "Sector 29, Gurugram",
      capacity: 850,
      date: "2025-04-30",
      Time: "19:00",
      isLiked: false,
      isBookmarked: true,
      availabilityStatus: "Maintenance",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "India Habitat Centre",
      address: "Lodhi Road, New Delhi",
      capacity: 500,
      date: "2025-05-15",
      Time: "16:00",
      isLiked: true,
      isBookmarked: false,
      availabilityStatus: "Available",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "The Leela Banquet",
      address: "Ambience Island, Gurugram",
      capacity: 400,
      date: "2025-05-25",
      Time: "18:30",
      isLiked: false,
      isBookmarked: true,
      availabilityStatus: "Occupied",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "Epicuria Food Mall Arena",
      address: "Nehru Place, New Delhi",
      capacity: 150,
      date: "2025-04-27",
      Time: "20:00",
      isLiked: true,
      isBookmarked: true,
      availabilityStatus: "Maintenance",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    {
      name: "Decathlon Open Grounds",
      address: "Sector 21, Noida",
      capacity: 600,
      date: "2025-05-05",
      Time: "15:00",
      isLiked: false,
      isBookmarked: false,
      availabilityStatus: "Available",
      imageUrl: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    }
  ];



  return (
    <View style={styles.mainContainer}>

      <FlatList
        ListHeaderComponent={<HeaderComponent scrollData={scrollData} tabsData={tabsData} selectedTab={selectedTab} setSelectedTab={setSelectedTab} />}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        data={roomsData}
        renderItem={RenderData}
      />

    </View>
  )
}

export default AvailableRooms

const styles = StyleSheet.create({
  mainContainer: {
    padding: dynamicSize(10),
    backgroundColor: COLORS.white,
    paddingBottom: dynamicSize(100)
  },
  headingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  headingLeft: {
    width: "70%",
  },
  headingText: {
    fontSize: dynamicSize(16),
    fontWeight: "bold"
  },
  subheadingText: {
    color: COLORS.dark_gray,
    fontSize: dynamicSize(12)
  },
  headingRight: {

  },
  addBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: dynamicSize(5),
    paddingHorizontal: dynamicSize(10),
    borderRadius: dynamicSize(5)
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: dynamicSize(14),
    fontWeight: "bold"
  },
  scrollContainer: {

  },
  scrollBox: {
    borderWidth: 1,
    marginRight: dynamicSize(10),
    borderColor: COLORS.gray,
    marginTop: dynamicSize(10),
    padding: dynamicSize(10),
    borderRadius: dynamicSize(5)
  },
  scrollHeading: {
    fontSize: dynamicSize(14),
    color: COLORS.light_gray
  },
  scrollNum: {
    fontWeight: "bold",
    fontSize: dynamicSize(16),
    paddingVertical: dynamicSize(5)
  },
  scrollDesc: {
    fontSize: dynamicSize(14),
    color: COLORS.light_gray
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.lighter_gray,
    marginTop: dynamicSize(20),
    paddingVertical: dynamicSize(10),
    borderRadius: dynamicSize(5),
    justifyContent: "space-evenly",
  },
  tabItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: dynamicSize(5),
    paddingHorizontal: dynamicSize(10),
    borderRadius: dynamicSize(5)
  },
  tabText: {
    marginLeft: dynamicSize(5)
  },

  renderDataContainer: {
    borderWidth: 1,
    marginTop: 10,
    borderColor: COLORS.gray,
    borderTopLeftRadius: dynamicSize(10),
    borderTopRightRadius: dynamicSize(10),
  },
  renderDataImageWrapper: {
    position: 'relative',
  },
  renderDataImage: {
    height: dynamicSize(150),
    width: '100%',
  },
  renderDataStatus: {
    position: 'absolute',
    left: dynamicSize(10),
    bottom: dynamicSize(10),
    backgroundColor: COLORS.white,
    paddingHorizontal: dynamicSize(6),
    paddingVertical: dynamicSize(3),
    fontSize: dynamicSize(12),
    borderRadius: dynamicSize(10),
    borderWidth: 1,
  },
  renderDataContent: {
    padding: dynamicSize(10),
  },
  renderDataHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  renderDataNameWrapper: {
    width: '50%',
  },
  renderDataName: {
    fontSize: dynamicSize(16),
    fontWeight: 'bold',
  },
  renderDataIcons: {
    flexDirection: 'row',
    width: '40%',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  renderDataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: dynamicSize(10),
    marginLeft: dynamicSize(5),
  },
  renderDataText: {
    fontSize: dynamicSize(12),
    paddingLeft: dynamicSize(5),
  },
  renderDataButtonWrapper: {
    justifyContent: 'center',
    marginVertical: dynamicSize(10),
  },
  renderDataButton: {
    backgroundColor: COLORS.primary,
    borderRadius: dynamicSize(5),
    paddingVertical: dynamicSize(10),
  },
  renderDataButtonText: {
    color: COLORS.white,
    fontSize: dynamicSize(13),
    textAlign: 'center',
    fontWeight: 'bold',
  },
})