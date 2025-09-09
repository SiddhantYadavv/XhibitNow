import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import COLORS from './constants/COLOUR';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreen = ({ navigation }) => {
  const router = useRouter()

  useEffect(() => {

    const navigationFunction = async () => {
      const userType =await AsyncStorage.getItem("userType")
      const token =await AsyncStorage.getItem("token")
      setTimeout(() => {
        if (userType === "user" && token) {
          router.replace({ pathname: '(insideApp)/Events' })
          return
        } else if (userType === "company" && token) {
          router.replace({ pathname: '(insideApp)/Home' })
          return
        }

        router.replace({ pathname: '(auth)/login' })
      }, 1)
    }
    navigationFunction()
    
  }, [router]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} />
      <View style={styles.innerContainer}>
        {/* <Image
          source={{ uri: 'https://www.breather.com/assets/svg/breather_logo.svg' }} 
          style={styles.logo}
        /> */}
        <ActivityIndicator size={'large'} color={COLORS.primary} />
        {/* <Text style={styles.appName}>Conference</Text>
        <Text style={styles.tagline}>The future of booking conference rooms</Text> */}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  innerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
  },
  tagline: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
  },
});

export default SplashScreen;
