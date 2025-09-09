import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, Platform } from 'react-native';
import COLORS from '../constants/COLOUR';
import logo from "../../assets/test.png"
import dynamicSize from '../../components/dynamicSize';
import { OtpInput } from "react-native-otp-entry";
import { useDispatch, useSelector } from 'react-redux';
import { otpVerifyThunk } from '../../redux/slices/otpVerifySlice';
import { resendOtpThunk } from '../../redux/slices/resendOtpSlice';
import { toast } from 'sonner-native';
import { ActivityIndicator } from 'react-native-web';



const OtpVerify = ({ navigation }) => {

  const dispatch = useDispatch()
  const isLoading = useSelector(state => state?.otpVerifySlice?.loading)

  const [otp, setOtp] = useState('');

  const showToastSuccess = (text) => {
    toast.success(text)
  };
  const showToastFail = (text) => {
    toast.error(text)
  };

  const handleResetPassword = () => {
    // Handle password reset logic here
    try {
      if (otp === '' || otp.length < 6) {
        alert('Please enter valid OTP');
        return;
      }
      // navigation.navigate('Login')
      const data = {
        email: "connectharsh8@gmail.com",
        otp: otp,
        role: "VISITOR"
      }
      dispatch(otpVerifyThunk(data)).unwrap()
        .then((res) => {
          // showToastSuccess(res.msg)
          console.log("DONE", res)
        })
        .catch((error) => {
          showToastFail(error)
          // console.log("Error here",error)

        });
    } catch (error) {
      console.error("Error at OTP verification");
    }
  };

  const resendOTP = () => {
    try {
      const data = {
        email: "connectharsh8@gmail.com",
        role: "VISITOR"
      }
      dispatch(resendOtpThunk(data)).unwrap()
        .then((res) => {
          // showToastSuccess(res.msg)
          console.log("DONE", res)
        })
        .catch((error) => {
          showToastFail(error)
          // console.log("Error here",error)

        });
    } catch (error) {
      console.error("Error at OTP verification");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={[styles.scrollContainer, { backgroundColor: COLORS.white }]}>
        <View style={styles.justifyAndAlignCenter}>
          <View style={{ minWidth: Platform.OS === "web" ? dynamicSize(700) : dynamicSize(400) }}>
            <View style={styles.header}>
              <Image
                source={logo}
                style={styles.logo}
              />
              <Text style={styles.headerText}>Enter Verification Code</Text>
              <Text style={[styles.subHeaderText, { width: "80%" }]}>
                We have sent an code to your email address
              </Text>
            </View>

            <View style={styles.formContainer}>
              <OtpInput
                numberOfDigits={6}
                onTextChange={(text) => setOtp(text)}
                theme={{
                  containerStyle: { marginVertical: 20 }
                }}
              />

              <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
                {isLoading ? <ActivityIndicator size={"small"} color={COLORS.white} /> : <Text style={styles.buttonText}>Submit</Text>}
              </TouchableOpacity>

              <View style={styles.footer}>
                <Text style={styles.footerText}>
                  Experiencing issues receiving the code?
                </Text>

                <TouchableOpacity onPress={() => resendOTP()}>
                  <Text style={styles.resendText}>Resend Code</Text>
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
    borderBottomWidth: 1,
    borderColor: COLORS.dark_gray,
    borderStyle: "dashed",
    paddingBottom: dynamicSize(20),
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subHeaderText: {
    fontSize: 14,
    color: '#666',
    textAlign: "center"
  },
  formContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 20,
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
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: "center",
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.dark_gray
  },
  resendText: {
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline"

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

export default OtpVerify;
