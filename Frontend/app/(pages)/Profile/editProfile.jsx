import React, { useEffect, useState } from 'react'
import { View, Text, Image, TextInput, StyleSheet, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, SafeAreaView, Keyboard, ActivityIndicator } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown';
import dynamicSize from '../../../components/dynamicSize';
import COLORS from '../../constants/COLOUR';
import { useSelector, useDispatch } from 'react-redux';
import { getProfileDetailThunk } from "../../../redux/slices/getProfileDetailsSlice.js"
import { editProfileDetailsThunk } from "../../../redux/slices/editProfileDetailsSlice.js"
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { toast } from 'sonner-native';

const EditProfile = () => {
    const dispatch = useDispatch()
    const ProfileDetails = useSelector(state => state.getProfileDetailsSlice?.result)
    const isLoading = useSelector(state => state.getProfileDetailsSlice?.loading)

    const [country, setCountry] = useState("");
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [industry, setIndustry] = useState("")
    const [jobTitle, setJobtitle] = useState("")
    const [mobileNumber, setMobileNumber] = useState("")



    const [selectedTab, setSelectedTab] = useState("Personal Info");

    const tabsData = [
        "Personal Info",
        "Account"
    ]



    useEffect(() => {
        dispatch(getProfileDetailThunk())
    }, [])
    useEffect(() => {
        if (ProfileDetails?.userDetails) {
            const { country, name, email, industry, jobTitle, mobile } = ProfileDetails.userDetails;
            setCountry(country || "");
            setFullName(name || "");
            setEmail(email || "");
            setIndustry(industry || "");
            setJobtitle(jobTitle || "");
            setMobileNumber(mobile || "");
        }
    }, [ProfileDetails])


    // console.log("ZZZZZ", ProfileDetails?.userDetails)

    const genderData = [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
        { label: 'Other', value: 'other' },
    ];
    const countryData = [
        { label: 'India', value: 'India' },
        { label: 'United States', value: 'United States' },
        { label: 'Canada', value: 'Canada' },
        { label: 'United Kingdom', value: 'United Kingdom' },
        { label: 'Australia', value: 'Australia' },
        { label: 'Germany', value: 'Germany' },
        { label: 'France', value: 'France' },
        { label: 'Italy', value: 'Italy' },
        { label: 'Brazil', value: 'Brazil' },
        { label: 'Japan', value: 'Japan' },
        { label: 'Mexico', value: 'Mexico' }
    ];

    const showToastSuccess = (text) => {
        toast.success(text)
    };
    const showToastFail = (text) => {
        toast.error(text)
    };

    const handleSubmit = async () => {
        try {
            // console.log("ZZZZZZ", fullName, email, industry, jobTitle, mobileNumber, country)
            const isEmpty = [fullName, email, industry, jobTitle, mobileNumber, country].some((val) => val.trim() === "")

            if (isEmpty) {
                return alert("All fields are required")
            }
            const content = {
                country: country,
                email: email,
                industry: industry,
                jobTitle: jobTitle,
                mobile: mobileNumber,
                name: fullName,
                profile: "https://res.cloudinary.com/dhzr8lfw2/image/upload/v1740053603/Conference_files/flgipw10xfrsptxjqlfw.jpg"
            }
            dispatch(editProfileDetailsThunk(content)).unwrap()
                .then(() => {
                    dispatch(getProfileDetailThunk())
                    showToastSuccess("Profile details updated")
                })
                .catch((error) => {
                    console.error("Error updating profile:", error);
                });

        } catch (error) {
            console.error("Error while updating profile ", error)
        }
    }

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size={'large'} color={COLORS.primary} />

            </View>
        )
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.headerContainer}>
                <Ionicons name="arrow-back-outline" size={24} color="black" onPress={() => router.back()} />
                <Text style={styles.headerText}>Edit Profile</Text>
                <View></View>
            </View>

            {/* Wrap the content inside KeyboardAvoidingView */}
            <KeyboardAvoidingView
                style={{ flex: 1 }}
            // behavior={Platform.OS === "ios" ? "padding" : "height"} // Adjust according to platform
            // keyboardVerticalOffset={Platform.OS !== "ios" ? 0 : 20} // This helps with offset on Android
            >
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={{ justifyContent: "center" }}>
                        <View>
                            <View style={styles.container}>
                                {/* Profile Image, Name, and Email */}
                                <View onStartShouldSetResponder={() => true} onResponderRelease={() => showToastFail('File select functionality pending')} style={styles.div1}>
                                    <Image
                                        source={{ uri: 'https://images.pexels.com/photos/818261/pexels-photo-818261.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' }}
                                        style={styles.profileImage}
                                    />
                                    <Text style={styles.name}>{ProfileDetails?.userDetails?.name}</Text>
                                    <Text style={styles.email}>{email}</Text>
                                </View>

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


                                {/* Input Fields */}
                                {selectedTab === "Personal Info" ? <View style={styles.fieldsContainer}>
                                    <View style={styles.headingContainer}>
                                        <Text style={styles.headingText}>Personal Information</Text>
                                        <Text style={styles.subHeadingText}>Update your personal datails</Text>
                                    </View>
                                    <View style={styles.div2}>
                                        <Text style={styles.label}>Full Name</Text>
                                        <TextInput
                                            value={fullName}
                                            onChangeText={(val) => setFullName(val)}
                                            style={styles.input}
                                            placeholder="Full Name"
                                        />
                                        <Text style={styles.label}>Email</Text>
                                        <TextInput
                                            value={email}
                                            editable={false}
                                            onChangeText={(val) => setEmail(val)}
                                            style={styles.input}
                                            placeholder="Email"
                                            keyboardType="email-address"
                                        />
                                        <Text style={styles.label}>Industry</Text>
                                        <TextInput
                                            value={industry}
                                            onChangeText={(val) => setIndustry(val)}
                                            style={styles.input}
                                            placeholder="Industry"
                                        />
                                        <Text style={styles.label}>Job Title</Text>
                                        <TextInput
                                            value={jobTitle}
                                            onChangeText={(val) => setJobtitle(val)}
                                            style={styles.input}
                                            placeholder="Job title"
                                        />
                                        <Text style={styles.label}>Mobile Number</Text>
                                        <TextInput
                                            value={mobileNumber}
                                            onChangeText={(val) => setMobileNumber(val)}
                                            style={styles.input}
                                            placeholder="Mobile Number"
                                            keyboardType="number-pad"
                                        />

                                        <Text style={styles.label}>Country</Text>
                                        <Dropdown
                                            style={styles.input}
                                            placeholderStyle={styles.placeholderStyle}
                                            selectedTextStyle={styles.selectedTextStyle}
                                            inputSearchStyle={styles.inputSearchStyle}
                                            iconStyle={styles.iconStyle}
                                            data={countryData}
                                            maxHeight={300}
                                            dropdownPosition='top'
                                            labelField="label"
                                            valueField="value"
                                            placeholder={country.trim() === "" ? "Country" : country}
                                            searchPlaceholder="Search..."
                                            value={country}
                                            onChange={item => {
                                                setCountry(item.value);
                                            }}
                                        />
                                    </View>

                                    {/* Save Button */}
                                    <TouchableOpacity onPress={() => handleSubmit()} style={styles.saveButton}>
                                        <Text style={styles.saveButtonText}>Save</Text>
                                    </TouchableOpacity>
                                </View> :
                                    <View style={styles.fieldsContainer}>
                                        <View style={styles.headingContainer}>
                                            <Text style={styles.headingText}>Account Settings</Text>
                                            <Text style={styles.subHeadingText}>Manage your account preferences</Text>
                                        </View>
                                        <View style={styles.div2}>
                                            <Text style={styles.label}>Username</Text>
                                            <TextInput
                                                value={fullName}
                                                onChangeText={(val) => setFullName(val)}
                                                style={styles.input}
                                                placeholder="Username"
                                            />
                                            <Text style={styles.label}>Password</Text>
                                            <TextInput
                                                value={email}
                                                onChangeText={(val) => setEmail(val)}
                                                style={styles.input}
                                                placeholder="Password"
                                                secureTextEntry={true}
                                            />
                                            <Text style={styles.label}>Confirm Password</Text>
                                            <TextInput
                                                value={industry}
                                                onChangeText={(val) => setIndustry(val)}
                                                style={styles.input}
                                                placeholder="Confirm Password"
                                                secureTextEntry={true}
                                            />
                                        </View>

                                        {/* Save Button */}
                                        <TouchableOpacity onPress={() => handleSubmit()} style={styles.saveButton}>
                                            <Text style={styles.saveButtonText}>Save</Text>
                                        </TouchableOpacity>
                                    </View>
                                }
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: dynamicSize(10),
        paddingBottom: dynamicSize(40),
        backgroundColor: COLORS.white
    },
    div1: {
        alignItems: 'center',
        marginBottom: dynamicSize(30),
    },
    profileImage: {
        width: dynamicSize(100),
        height: dynamicSize(100),
        borderRadius: dynamicSize(50),
        marginBottom: dynamicSize(10),
    },
    name: {
        fontSize: dynamicSize(20),
        fontWeight: 'bold',
    },
    email: {
        fontSize: 16,
        color: '#777',
    },
    fieldsContainer: {
        borderWidth: 1,
        padding: dynamicSize(10),
        borderColor: COLORS.gray,
        borderRadius: dynamicSize(5)
    },
    headingContainer: {
        paddingVertical: dynamicSize(10),
        paddingBottom: dynamicSize(20)
    },
    headingText: {
        fontWeight: "bold",
        fontSize: dynamicSize(16)
    },
    subHeadingText: {
        fontSize: dynamicSize(12)
    },
    div2: {
        marginBottom: dynamicSize(20),
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: dynamicSize(5)
    },
    input: {
        height: dynamicSize(50),
        borderColor: '#ddd',
        borderWidth: dynamicSize(1),
        borderRadius: dynamicSize(8),
        marginBottom: dynamicSize(15),
        paddingHorizontal: dynamicSize(15),
        fontSize: dynamicSize(14),
        backgroundColor: '#f9f9f9',
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: dynamicSize(12),
        borderRadius: dynamicSize(5),
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontSize: dynamicSize(16),
        fontWeight: 'bold',
    },
    placeholderStyle: {
        fontSize: dynamicSize(14),
    },
    selectedTextStyle: {
        fontSize: dynamicSize(14),
    },
    iconStyle: {
        width: dynamicSize(20),
        height: dynamicSize(20),
    },
    inputSearchStyle: {
        height: dynamicSize(40),
        fontSize: 14,
    },
    headerContainer: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        padding: 10,
        paddingTop: 30,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray
    },
    headerText: {
        fontSize: 20,
        fontWeight: "500",
    },
    tabsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        marginVertical: dynamicSize(10),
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
});

export default EditProfile;
