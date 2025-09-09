import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { useCallback, useMemo, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome';
import dynamicSize from '../../../components/dynamicSize';
import { router } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Entypo from '@expo/vector-icons/Entypo';
import COLORS from '../../constants/COLOUR';
import { StatusBar } from 'expo-status-bar';
import ReferAndEarn from '../../../components/companyComponents/referAndEarn/ReferAndEarn';
import { BottomSheetModal, BottomSheetView, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Profile = () => {

  const bottomSheetModalRef = useRef(null);

  // callbacks
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  // const handleSheetChanges = useCallback((index) => {
  //   console.log('handleSheetChanges', index);
  // }, []);

  const user = {
    name: "John Doe",
    email: "johndoe@example.com",
    imageUrl: "https://images.pexels.com/photos/818261/pexels-photo-818261.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <SafeAreaView style={styles.SAV_Container}>
        <StatusBar hidden={false} backgroundColor={COLORS.white} />
        <View style={[styles.div1]}>
          {/* Profile Image */}
          <View style={{ borderRadius: 100 }}>
            <Image source={{ uri: user.imageUrl }} style={styles.profileImage} />
            <TouchableOpacity onPress={() => router.navigate({ pathname: "(pages)/Profile/editProfile" })}>
              <MaterialCommunityIcons style={styles.pencil} name="pencil-circle" size={30} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          {/* User's Name */}
          <Text style={styles.name}>{user.name}</Text>
          {/* User's Email */}
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.justifyAndAlignCenter}>
          <View style={{ width: "100%" }}>
            <View style={styles.div2}>
              {/* Navigation Links */}
              <TouchableOpacity style={styles.link} onPress={() => alert('Navigate to My Address')}>
                <View style={styles.linkContent}>
                  <Icon name="address-book" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Profile</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.link} onPress={() => router.navigate({ pathname: "(pages)/Company/Account/notificationSettings" })}>
                <View style={styles.linkContent}>
                  <Icon name="cogs" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Settings</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.link} onPress={() => alert('Navigate to Account')}>
                <View style={styles.linkContent}>
                  <Icon name="user" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Account</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.link} onPress={() => router.navigate({ pathname: "(pages)/Company/Account/helpAndSupport" })}>
                <View style={styles.linkContent}>
                  <Icon name="life-ring" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Help and Support</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              {/* New Links */}
              <TouchableOpacity style={styles.link} onPress={() => alert('Navigate to History')}>
                <View style={styles.linkContent}>
                  <Icon name="history" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>History</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.link} onPress={() => router.navigate({ pathname: "(pages)/Company/Account/Payment/paymentDetails" })}>
                <View style={styles.linkContent}>
                  <Icon name="credit-card" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Payment Details</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.link} onPress={handlePresentModalPress}>
                <View style={styles.linkContent}>
                  <Entypo name="share-alternative" size={dynamicSize(20)} color="black" />
                  <Text style={styles.linkText}>Refer & Earn</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <View style={{ alignItems: "center" }}>
                <TouchableOpacity onPress={() => {
                  AsyncStorage.clear()
                  router.replace({ pathname: "../../(auth)/login" })
                }}
                  style={styles.buttonStyle}>
                  <MaterialCommunityIcons name="logout" size={24} color={COLORS.white} />
                  <Text style={{ color: COLORS.white, fontWeight: 600, }}> Logout</Text>
                </TouchableOpacity>
              </View>


              {/* <TouchableOpacity style={styles.link} onPress={() => alert('Navigate to Account Info')}>
                <View style={styles.linkContent}>
                  <Icon name="info-circle" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Account Info</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.link} onPress={() => {
                AsyncStorage.clear()
                router.replace({ pathname: "(auth)/login" })
              }}>
                <View style={styles.linkContent}>
                  <Icon name="sign-out" size={dynamicSize(20)} color="#333" />
                  <Text style={styles.linkText}>Logout</Text>
                </View>
                <Icon name="chevron-right" size={dynamicSize(20)} color="#aaa" />
              </TouchableOpacity> */}
            </View>
          </View>
        </View>
      </SafeAreaView>
      <BottomSheetModalProvider>
        <BottomSheetModal
          ref={bottomSheetModalRef}
          style={{ borderWidth: 1, borderColor: COLORS.gray }}
        // onChange={handleSheetChanges}

        >
          <BottomSheetView>
            <ReferAndEarn />
          </BottomSheetView>
        </BottomSheetModal>
      </BottomSheetModalProvider>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    height: "100%",
    alignItems: "center",
    width: "100%"
  },
  SAV_Container: {
    backgroundColor: COLORS.white,
    height: "100%",
    width: "100%"
  },
  div1: {
    alignItems: 'center',
    marginVertical: dynamicSize(10),
  },
  profileImage: {
    width: dynamicSize(120),
    height: dynamicSize(120),
    borderRadius: dynamicSize(60),
    borderWidth: dynamicSize(2),
    borderColor: '#ccc',
  },
  name: {
    marginTop: dynamicSize(15),
    fontSize: dynamicSize(18),
    fontWeight: 'bold',
    color: '#333',
  },
  email: {
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
    color: '#555',
  },
  div2: {
    marginTop: dynamicSize(10),
    paddingHorizontal: dynamicSize(10),
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: dynamicSize(15),
    borderBottomWidth: dynamicSize(1),
    borderBottomColor: '#ddd',
    marginHorizontal: dynamicSize(10)
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  linkText: {
    marginLeft: dynamicSize(15),
    fontSize: dynamicSize(14),
    color: '#333',
  },
  pencil: {
    position: "absolute",
    bottom: 1,
    right: 1,
    backgroundColor: "white",
    borderRadius: 100
  },
  justifyAndAlignCenter: {
    justifyContent: "center",
    alignItems: "center"
  },
  buttonStyle: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    // borderWidth:2,
    width: "100%",
    padding: dynamicSize(10),
    borderRadius: 10,
    marginTop: dynamicSize(20)
  }
});
