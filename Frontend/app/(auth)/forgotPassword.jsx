import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, Platform } from 'react-native';
import COLORS from '../constants/COLOUR';
import logo from "../../assets/test.png"
import dynamicSize from '../../components/dynamicSize';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPasswordThunk } from '../../redux/slices/forgotPasswordSlice';
import { toast } from 'sonner-native';
import { ActivityIndicator } from 'react-native-web';



const ForgotPasswordPage = ({ navigation }) => {

  const dispatch = useDispatch()
  const isLoading = useSelector(state => state?.forgotPasswordSlice?.loading)

  const [email, setEmail] = useState('');

    const showToastSuccess = (text) => {
        toast.success(text)
      };
      const showToastFail = (text) => {
        toast.error(text)
      };

  const handleResetPassword = () => {
    // Handle password reset logic here
    try {
      if (email === '') {
        alert('Please enter your email');
        return;
      }
      const data= {
        email:email
      }
      dispatch(forgotPasswordThunk(data)).unwrap()
        .then((res) => {
          showToastSuccess(res.msg)
        })
        .catch((error) => {
          showToastFail(error)
        });

      // navigation.navigate('Login');
    } catch (error) {
      console.error("Error at forgot password:");

    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={[styles.scrollContainer, { backgroundColor: COLORS.white }]}>
        <View style={styles.justifyAndAlignCenter}>
          <View style={{ maxWidth: Platform.OS === "web" ? dynamicSize(700) : dynamicSize(400) }}>
            <View style={styles.header}>
              <Image
                source={logo}
                style={styles.logo}
              />
              <Text style={styles.headerText}>Forgot Password?</Text>
              <Text style={[styles.subHeaderText, { width: "80%" }]}>
                Enter your email address to receive a link to reset your password.
              </Text>
            </View>

            <View style={styles.formContainer}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />

              <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
               {isLoading ? <ActivityIndicator size={"small"} color={COLORS.white}/> : <Text style={styles.buttonText}>Send Reset Link</Text>}
              </TouchableOpacity>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  Remembered your password?{' '}
                </Text>

                <TouchableOpacity onPress={() => router.back()}>
                  <Text style={[styles.footerText, { color: COLORS.primary }]}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subHeaderText: {
    fontSize: 16,
    color: '#666',
    textAlign: "center"
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    // elevation: 5,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderBottomWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    // backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 4,
    paddingVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
  },
  logo: {
    width: 140,
    height: 60,
    resizeMode: 'contain',
    marginBottom: dynamicSize(30)
  },
  justifyAndAlignCenter: {
    justifyContent: "center",
    alignItems: "center"
  }
});

export default ForgotPasswordPage;
