import React, { useEffect, useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Platform } from 'react-native';
import COLORS from '../constants/COLOUR';
import { Dropdown } from 'react-native-element-dropdown';
import { router, useLocalSearchParams } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux'
import { CreateUser } from "../../redux/slices/signupSlice"
import logo from "../../assets/test.png"
// import googleLogo from "../../assets/google.png"
import dynamicSize from '../../components/dynamicSize';
import BouncyCheckbox from "react-native-bouncy-checkbox";
// import * as Google from "expo-auth-session/providers/google";
// import * as WebBrowser from "expo-web-browser"

// WebBrowser.maybeCompleteAuthSession()

// const GCID = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID

// GoogleSignin.configure({
//   webClientId:process.env.GOOGLE_CLIENT_ID,
//   // iosClientId: 'yourID',
//   scopes: ['profile', 'email'],
// });


const SignUpPage = ({ navigation }) => {

    const {referralCode} = useLocalSearchParams()

  // const [request, response, promptAsync] = Google.useAuthRequest({
  //   webClientId: GCID,
  //   androidClientId: GCID
  // });
  // const [user, setUser] = useState(null);

  // useEffect(() => {
  //   if (response?.type === 'success') {
  //     const { id_token } = response.params;

  //     // Now you can send this id_token to your server or do something with the user info
  //     // For example, retrieve the user data from Google API
  //     fetch(`https://www.googleapis.com/oauth2/v3/userinfo?alt=json&access_token=${id_token}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setUser(data);
  //         Alert.alert('Signed in!', `Hello ${data.name}`);
  //       })
  //       .catch((error) => {
  //         Alert.alert('Error', 'Something went wrong');
  //       });
  //   }
  // }, [response]);

  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [referralCodeState,setReferralCodeState]=useState("")
  const [userType, setUserType] = useState("");



  const handlePress = (option) => {
    setUserType(option === userType ? "" : option);
  };

  const handleSignUp = () => {
    // Implement sign-up logic here
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    if ([email, password, confirmPassword, userType].some((val) => val?.trim() === "" )) {
      alert("All fields are required!");
      return
    }
    let data = {
      rType: userType,
      email: email,
      password: password,
      cpassword: confirmPassword
    }
    // console.log("SSSSSSSS",data)
    dispatch(CreateUser(data)).then((data) => {
      data?.payload?.status === "200" && alert("Signup successfull")
    })
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.justifyAndAlignCenter}>
          <View style={{ minWidth: Platform.OS === "web" ? dynamicSize(700) : dynamicSize(400) }}>
            <View style={styles.header}>
                <Image
                  source={logo}
                  style={styles.logo}
                />
              <Text style={styles.headerText}>Sign Up</Text>
              {/* <Text style={styles.subHeaderText}>Please fill in the details below</Text> */}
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
                    onPress={() => handlePress('User')}
                    isChecked={userType === 'User'}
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
                    onPress={() => handlePress('Company')}
                    isChecked={userType === 'Company'}
                    disableText={true}
                  />
                  <Text style={{ marginLeft: dynamicSize(2) }}>Company</Text>
                </View>

              </View>
              {/* <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          /> */}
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
              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TextInput
                style={styles.input}
                placeholder="Referral Code"
                // secureTextEntry
                editable={referralCode ? false : true}
                value={referralCode ? referralCode : referralCodeState}
                onChangeText={setReferralCodeState}
              />

              <TouchableOpacity style={styles.button} 
              onPress={()=>{router.navigate({pathname:"(auth)/otpVerify"})}}
              // onPress={handleSignUp}
              >
                <Text style={styles.buttonText}>Sign Up</Text>
              </TouchableOpacity>

              {/* <TouchableOpacity style={styles.googleButton} onPress={() => promptAsync()}>
                <Image
                  source={googleLogo}
                  style={styles.googleLogo}
                />
                <Text style={[styles.buttonText, { color: COLORS.dark_gray }]}>Continue with Google</Text>
              </TouchableOpacity> */}

              <View style={styles.footer}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <TouchableOpacity onPress={()=>{router.navigate({pathname:"(auth)/login"})}}>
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
    backgroundColor: COLORS.white
  },
  header: {
    alignItems: 'center',
    // marginBottom: 40,
    // backgroundColor:"red"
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
    borderRadius: 8,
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
  googleButton: {
    flexDirection:"row",
    backgroundColor: COLORS.lighter_gray,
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
  dropdown: {
    margin: 16,
    height: 50,
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
  },
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  logo: {
    marginTop:10,
    width: 140,
    height: 60,
    resizeMode: 'contain',
  },
  googleLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  justifyAndAlignCenter: {
    justifyContent: "center",
    alignItems: "center"
  }
});

export default SignUpPage;
