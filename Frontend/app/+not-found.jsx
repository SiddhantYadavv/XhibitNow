import React from 'react';
import { Link, Stack } from 'expo-router';
import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from './constants/COLOUR';

const COLOR = {
  text: '#333',
  background: '#F5F5F5',
};

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ headerShown:false }} />
      <View style={styles.container}>
        <Ionicons name="ios-alert" size={80} color={COLORS.primary} style={styles.icon} />
        <Text style={styles.message}>This screen doesn't exist.</Text>
        <Link href="/" style={styles.link}>
          <Ionicons name="home" size={24} color="#fff" style={styles.iconLink} />
          <Text style={styles.linkText}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: COLOR.background,
  },
  message: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLOR.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    flexDirection: 'row', // To align the icon and text horizontally
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  icon: {
    marginBottom: 20,
  },
  iconLink: {
    marginRight: 10, // Space between icon and text
  },
});
