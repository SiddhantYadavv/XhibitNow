import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform, RefreshControl } from 'react-native';
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome, EvilIcons } from '@expo/vector-icons';
import COLORS from '../../constants/COLOUR';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicSize from '../../../components/dynamicSize';

const PaymentHistory = () => {

    const [data, setData] = useState([])
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {

        getEventsByBookerId()

    }, [refreshing])

    function formatDateTime(isoString) {
        const date = new Date(isoString);

        const options = { day: '2-digit', month: 'short', year: 'numeric' };
        const formattedDate = date.toLocaleDateString('en-GB', options).replace(/ /g, ' ');

        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;

        return {
            date: formattedDate,
            time: formattedTime
        };
    }

    const getEventsByBookerId = async () => {
        const id = await AsyncStorage.getItem('userId');
        if (id) {
            const response = await axios.get(`${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/booking/getAllBookings?userId=${id}`)
            setData(response.data.data);
        } else {
            console.error("User ID not found in AsyncStorage");
        }
    }

    const onRefresh = async () => {
        setRefreshing(true);
        await getEventsByBookerId()
        setRefreshing(false);
    }
    return (
        <ScrollView overScrollMode='never' showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollView} refreshControl={<RefreshControl onRefresh={onRefresh} refreshing={refreshing} />} >
            <StatusBar backgroundColor={COLORS.white} hidden={false} />

            <View style={styles.justifyAndAlignCenter}>
                {data?.length > 0 ? (
                    data.map((item, i) => {
                        const { date, time } = formatDateTime(item?.bookingDate);

                        return (
                            <View key={i} style={styles.card}>
                                <View style={styles.upperCard}>
                                    <View style={styles.upperCardLeft}>
                                        <Text style={[styles.textBlackHeading, { fontSize: dynamicSize(14), paddingBottom: 5 }]}>{item?.eventId !== null ? item?.eventId?.eventName : "Event does not exist anymore"} </Text>
                                        <View>
                                            <Text style={styles.textBlackHeading}>Payment Id: </Text>
                                            <Text style={styles.textBlack}>{item?._id}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.upperCardRight}>
                                        <View style={styles.dateTimeContainer}>
                                            <FontAwesome name="calendar" size={15} color={COLORS.dark_gray} />
                                            <Text style={styles.dateTimeText}>{date}</Text>
                                        </View>
                                        <View style={styles.dateTimeContainer}>
                                            <EvilIcons name="clock" size={20} color="black" />
                                            <Text style={styles.dateTimeText}>{time}</Text>
                                        </View>
                                    </View>
                                </View>
                                {item.eventId.eventType === "Paid" ?
                                    <View style={styles.lowerCard}>
                                        <Text style={styles.textBlackHeading}>Amount Paid: </Text>
                                        <Text style={styles.price}>₹ {item?.eventId?.ticketPrice}</Text>
                                    </View> :
                                    <View style={styles.lowerCard}>
                                        <Text style={styles.price}>Free Event</Text>
                                    </View>}
                            </View>
                        );
                    })
                ) : (
                    <View style={styles.noActivityContainer}>
                        <Text style={styles.noActivityText}>No activity yet</Text>
                    </View>
                )}


            </View>
        </ScrollView >
    );
};

export default PaymentHistory;

const styles = StyleSheet.create({
    justifyAndAlignCenter: {
        justifyContent: "center",
        alignItems: "center"
    },
    scrollView: {
        marginBottom: 50,
        paddingBottom: 10
    },
    filterMenu: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        backgroundColor: "white",
        padding: 10
    },
    filterItem: {
        padding: 5,
    },
    filterText: {
        fontSize: 14,
        color: COLORS.dark_gray,
    },
    activeText: {
        fontSize: 14,
        color: COLORS.primary,
        borderBottomWidth: 1,
        paddingBottom: 5,
        borderBottomColor: COLORS.primary,
        marginBottom: -8
    },
    card: {
        marginTop: 15,
        marginHorizontal: 15,
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    upperCard: {
        flexDirection: "row",
        padding: 10,
        justifyContent: "space-between"
    },
    upperCardLeft: {
        width: "70%",
    },
    upperCardRight: {
        alignItems: "flex-start",
        width: "30%",
    },
    dateTimeContainer: {
        flexDirection: "row",
    },
    dateTimeText: {
        color: COLORS.dark_gray,
        paddingLeft: 5,
    },
    textBlack: {
        color: COLORS.black,
    },
    textBlackHeading: {
        color: COLORS.black,
        fontWeight: "bold",
    },

    lowerCard: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10
    },
    price: {
        color: COLORS.primary,
        fontWeight: "bold"
    },
    statusContainer: {
        backgroundColor: '#00808050',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 5,
    },
    statusText: {
        color: COLORS.primary,
        fontWeight: "bold"
    },
    noActivityContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    noActivityText: {
        fontSize: 16,
        color: '#888',
    }
});
