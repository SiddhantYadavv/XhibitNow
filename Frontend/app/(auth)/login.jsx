import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Platform, Image, ActivityIndicator } from 'react-native';
import COLORS from '../constants/COLOUR';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
// import { Dropdown } from 'react-native-element-dropdown';
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, companyLogin } from '../../redux/slices/loginSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import logo from "../../assets/test.png"
// import googleLogo from "../../assets/google.png"
import dynamicSize from '../../components/dynamicSize';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import { useNotification } from '../../context/NotificationContext';


const LoginPage = () => {
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.loginSlice)
  const { expoPushToken } = useNotification();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState("");

  const handlePress = (option) => {
    setUserType(option === userType ? "" : option);
  };

  const handleLogin = async () => {
    if ([email, password, userType].some((val) => val?.trim() === "")) {
      alert("All fields are required!");
      return
    }
    let data = {
      // rType:value,
      email: email,
      password: password,
    }
    // router.replace({ pathname: "../(tabs)/Events" })
    if (userType === "user") {
      dispatch(loginUser(data)).then(async (data) => {
        if (data?.payload?.statusCode == "200") {
          await AsyncStorage.setItem('userType', userType)
          router.replace({ pathname: "../(tabs)/Events" })
        }
      })
    } else {
      dispatch(companyLogin(data)).then(async (data) => {
        if (data?.payload?.statusCode == "200") {
          await AsyncStorage.setItem('userType', userType)
          router.replace({ pathname: "../(tabs)/Home" })
        }
      })
    }

  };

  useEffect(() => {

    console.log("Notification token:", expoPushToken)

    const getToken = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const userType = await AsyncStorage.getItem('userType');
        if (token) {
          console.log('Token exists:', token);
          console.log('Type:', userType);
          // router.replace({pathname:"../(tabs)/Home"})
        } else {
          console.log('No token found');
        }
      } catch (error) {
        console.error('Error getting token:', error);
      }
    };

    getToken();
  }, [expoPushToken]);


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} />
      <ScrollView contentContainerStyle={[styles.scrollContainer, { backgroundColor: "white" }]}>
        <View style={styles.justifyAndAlignCenter}>
          <View style={{ minWidth: Platform.OS === "web" ? dynamicSize(700) : dynamicSize(400) }}>
            <View style={styles.header}>
              <Image
                source={logo}
                style={styles.logo}
              />
              <Text style={styles.headerText}>Login</Text>
              {/* <Text style={styles.subHeaderText}>Please login to continue</Text> */}
            </View>

            <View style={styles.formContainer}>
              <View style={{ width: "100%", flexDirection: "row", justifyContent: "space-evenly", marginBottom: 5 }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <BouncyCheckbox
                    size={20}
                    fillColor={COLORS.primary}
                    unFillColor="#FFFFFF"
                    text="User"
                    iconStyle={{ borderColor: "red" }}
                    innerIconStyle={{ borderWidth: 2 }}
                    onPress={() => handlePress('user')}
                    isChecked={userType === 'user'}
                    disableText={true}
                  />
                  <Text style={{ marginLeft: dynamicSize(2) }}>User</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <BouncyCheckbox
                    size={20}
                    fillColor={COLORS.primary}
                    unFillColor="#FFFFFF"
                    text="Company"
                    iconStyle={{ borderColor: "red" }}
                    innerIconStyle={{ borderWidth: 2 }}
                    onPress={() => handlePress('company')}
                    isChecked={userType === 'company'}
                    disableText={true}
                  />
                  <Text style={{ marginLeft: dynamicSize(2) }}>Company</Text>
                </View>

              </View>
              {/* <Dropdown
              style={styles.input}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={data}
              // search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder="User Type"
              searchPlaceholder="Search..."
              value={value}
              onChange={item => {
                setValue(item.value);
              }}
             /> */}

              <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />

              <TouchableOpacity style={styles.button} onPress={handleLogin}>
                {
                  loading ?
                    <ActivityIndicator size={'large'} color={COLORS.white} />
                    :
                    <Text style={styles.buttonText}>Login</Text>
                }
              </TouchableOpacity>

              {/* <TouchableOpacity style={styles.googleButton} onPress={() => promptAsync()}>
                <Image
                  source={googleLogo}
                  style={styles.googleLogo}
                />
                <Text style={[styles.buttonText, { color: COLORS.dark_gray }]}>Continue with Google</Text>
              </TouchableOpacity> */}


              <View style={styles.footer}>
                <TouchableOpacity onPress={() => router.navigate({ pathname: "(auth)/forgotPassword" })}>
                  <Text style={styles.footerText}>Forgot Password?</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.replace({ pathname: "/(company)/(tabs)/Events" })}>
                  <Text style={[styles.footerText, { marginVertical: 10 }]}>Or</Text>
                </TouchableOpacity>


                <View style={{ flexDirection: "row" }}>
                  <Text style={styles.footerText}>Don't have an account? </Text>
                  <TouchableOpacity onPress={() => router.navigate({ pathname: "(auth)/signup" })}>
                    <Text style={[styles.footerText, { color: COLORS.primary }]}>Sign Up</Text>
                  </TouchableOpacity>
                </View>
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
    // backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subHeaderText: {
    fontSize: 16,
    color: '#666',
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
    borderRadius: 4,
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
    color: COLORS.black,
    fontSize: 14,
  },
  logo: {
    width: 140,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  justifyAndAlignCenter: {
    justifyContent: "center",
    alignItems: "center"
  },
  googleButton: {
    flexDirection: "row",
    backgroundColor: COLORS.lighter_gray,
    borderRadius: 4,
    paddingVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  googleLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  }
});

export default LoginPage;
