import React from 'react';
import { View, Image, StatusBar, Platform, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Room from "../assets/images/meetingRoom.jpeg"
import dynamicSize from './dynamicSize';
import COLORS from '../app/constants/COLOUR';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router, useNavigation } from 'expo-router';
import { toast } from 'sonner-native';

const HeaderNew = (props) => {
    const navigation = useNavigation();
    return (
        <>
            <StatusBar hidden />
            <View style={styles.statusBarImageContainer}>
                <Image
                    source={Room}
                    style={styles.statusBarImage}
                />
                <View style={styles.absoluteContainer}>
                    <View style={styles.headerContainer}>
                        <View style={styles.circleImageContainer}>
                            <Image
                                source={{ uri: "https://images.pexels.com/photos/818261/pexels-photo-818261.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" }}
                                style={styles.circleImage}
                            />
                        </View>
                        <View style={styles.iconContainer}>
                            <TouchableOpacity style={styles.bellIcon}>
                                <FontAwesome name="bell-o" size={24} color={COLORS.white} />
                            </TouchableOpacity>
                            {/* <TouchableOpacity onPress={() => navigation.openDrawer()}>
                            <Feather name="menu" size={30} color={COLORS.white} />
                            </TouchableOpacity> */}
                        </View>
                    </View>
                    <View style={[styles.textContainer, styles.textPadding]}>
                        <Text style={styles.headingText}>{props.heading}</Text>
                        <Text style={styles.subHeadingText}>{props.subHeading}</Text>
                    </View>
                    <View style={styles.searchContainer}>
                        <View style={styles.searchBox}>
                            <View style={styles.searchInputContainer}>
                                <Text style={styles.searchText}>VVVVVVV</Text>
                            </View>
                            <TouchableOpacity onPress={()=>toast.info("Search bar cannot be empty")} style={styles.searchButton}>
                                <FontAwesome name="search" size={20} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    statusBarImageContainer: {
        height: dynamicSize(300),
        position: 'relative',
    },
    statusBarImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    absoluteContainer: {
        position: 'absolute',
        justifyContent: "space-evenly",
        backgroundColor:"#00000050",
        height:"100%",
        width:"100%",
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerContainer: {
        flexDirection: "row",
        width: '100%',
        justifyContent: 'space-between',
        paddingTop: 20,
        paddingHorizontal: 10,
    },
    circleImageContainer: {
        width: dynamicSize(40),
        height: dynamicSize(40),
        borderRadius: dynamicSize(25),
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    iconContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    bellIcon: {
        marginRight: 10,
    },
    textContainer: {
        width: "100%",
        justifyContent: "flex-end",
        alignItems: "center",
        marginBottom: 10,
    },
    textPadding: {
        padding: 20,
    },
    headingText: {
        color: COLORS.white,
        fontSize: 30,
        fontWeight: "900",
    },
    subHeadingText: {
        color: COLORS.white,
        textAlign: "center",
    },
    searchContainer: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
    },
    searchBox: {
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        width: "80%",
        backgroundColor: "#ffffff50",
        borderRadius: 5,
        paddingVertical: 5,
    },
    searchInputContainer: {
        width: "80%",
        backgroundColor: COLORS.white,
        padding: 5,
        borderTopLeftRadius: 5,
        borderBottomLeftRadius: 5,
    },
    searchText: {
        color: "white",
    },
    searchButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderTopRightRadius: 5,
        borderBottomRightRadius: 5,
    },
});

export default HeaderNew;
