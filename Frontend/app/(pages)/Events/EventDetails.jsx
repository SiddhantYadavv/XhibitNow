import * as React from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity, Dimensions, Text, View, Platform, ActivityIndicator } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import dynamicSize from "../../../components/dynamicSize";
import COLORS from "../../constants/COLOUR";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useLocalSearchParams } from "expo-router";
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import axios from "axios";
import { useState, useEffect } from "react";
import RazorpayCheckout from 'react-native-razorpay';
import { toast } from "sonner-native";
import logo from "../../../assets/test.png"
import AsyncStorage from "@react-native-async-storage/async-storage";

const amenitiesData = [
    "wifi",
    "projector",
    "whiteboard",
    "AC",
]
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP;
const RoomDetails = () => {

    const { id } = useLocalSearchParams();
    const [roomDetails, setRoomDetails] = useState(null)
    const [isPaymentLoading, setIsPaymentLoading] = useState(false);
    const [userId, setUserId] = useState(null);
    const [userType, setUserType] = useState(null);

    const ref = React.useRef(null);
    const progress = useSharedValue(0);

    const onPressPagination = (index) => {
        ref.current?.scrollTo({
            count: index - progress.value,
            animated: true,
        });
    };

    useEffect(() => {

        if (!id) return
        const fetchRoomDetails = async () => {
            const userID = await AsyncStorage.getItem('userId');
            const typeOfUser = await AsyncStorage.getItem("userType")
            setUserType(typeOfUser);
            setUserId(userID);
            try {
                const response = await axios.get(`${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/event/getEventById`, {
                    params: {
                        eventId: id,
                        userId: userID
                    }
                });
                setRoomDetails(response.data.data);
            } catch (error) {
                console.error("Error fetching room details:", error);
            }
        }
        fetchRoomDetails()
    }, [id]);


    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    }

    const showToastSuccess = (text) => {
        toast.success(text)
    };
    const showToastFail = (text) => {
        toast.error(text)
    };

    const createOrder = async (finalAmount) => {
        try {
            if (!finalAmount || isNaN(finalAmount)) {
                throw new Error('Invalid amount provided for order creation');
            }
            const response = await axios.post(`${baseUrl}/payment/createOrder`, { amount: finalAmount });
            return response.data;
        } catch (error) {
            console.error('Error creating order:', error.response?.data || error.message);
        }
    };

    const bookTicket = async (roi, rpi, rs, freeEvent) => {
        if (!isPaymentLoading) {
            setIsPaymentLoading(true)
        }
        try {
            const response = await axios.post(`${baseUrl}/booking/createTicketBooking`, {
                "userType": userType,
                "userId": userId,
                "eventId": id,
                "razorpay_order_id": roi,
                "razorpay_payment_id": rpi,
                "razorpay_signature": rs,
                "eventType": freeEvent
            });
            showToastSuccess("Ticket Booked")
            setIsPaymentLoading(false)
            setTimeout(() => {
                router.navigate({ pathname: "(pages)/Company/Activity/activityPage", params: { page: "Attendees" } })
            }, 1000);
            return response.data;
        } catch (error) {
            setIsPaymentLoading(false)
            console.error('Error creating order:', error.response?.data || error.message);
        }
    };

    const handlePayment = async (amount) => {
        const finalAmount = Number(amount) * 100
        setIsPaymentLoading(true);
        try {
            const orderData = await createOrder(finalAmount)
            if (!RazorpayCheckout) {
                showToastFail("RazorpayCheckout is not initialized");
                return;
            }

            const options = {
                description: 'Credits towards consultation',
                image: logo,
                currency: 'INR',
                key: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID,
                key_secret: process.env.EXPO_PUBLIC_RAZORPAY_KEY_SECRET,
                amount: finalAmount,
                name: 'Conference',
                order_id: orderData.data.id,
                prefill: {
                    email: 'void@razorpay.com',
                    contact: '9191919191',
                    name: 'Conference',
                },
                theme: { color: COLORS.primary },
            };

            RazorpayCheckout.open(options)
                .then(async (response) => {

                    await axios.post(`${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/payment/verifyPayment`, {
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                    });
                    return response
                })
                .then((verifyResponse) => {
                    // showToastSuccess("Payment Success")
                    bookTicket(verifyResponse.razorpay_order_id, verifyResponse.razorpay_payment_id, verifyResponse.razorpay_signature)
                    setIsPaymentLoading(false);
                })
                .catch((error) => {
                    showToastFail("Payment Failed")
                    setIsPaymentLoading(false);

                });

        } catch (error) {
            showToastFail('Order creation failed')
            console.log("Payment failure:", error.message);
            setIsPaymentLoading(false);

        }

    };

    return (
        <View style={{ backgroundColor: COLORS.white }}>
            <ScrollView overScrollMode="never" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
                <View style={[styles.centeredContainer, { marginBottom: 50, minHeight: Dimensions.get("window").height }]}>
                    <View style={styles.cardContainer}>

                        <View style={styles.headingContainer}>
                            <Text style={styles.headingText}>{roomDetails?.eventName}</Text>
                            <Text style={styles.subHeadingText}>Hosted by: {roomDetails?.createdBy?.companyName}</Text>
                        </View>
                        {/* ----------------------------------------------------------------------------------------------------- */}
                        <View style={[styles.card, styles.padding10Horizontal]}>

                            <View style={[styles.sectionWithBorder, styles.padding10Vertical]}>
                                <Text style={styles.headingText}>Event Details</Text>
                                <Text style={[styles.headingText, styles.padding10Vertical, { color: COLORS.primary }]}>Description</Text>
                                <Text style={styles.normalText} >{roomDetails?.description}</Text>
                            </View>

                            <View style={[styles.sectionWithBorder, styles.padding10Vertical]}>
                                <Text style={[styles.headingText, styles.padding10Vertical, { color: COLORS.primary }]}>Date and time</Text>
                                <View style={styles.dateAndTimeContainer}>
                                    <View style={styles.dateRow}>
                                        <FontAwesome5 name="calendar-alt" size={16} color={COLORS.primary} />
                                        <Text style={[styles.normalText, { paddingLeft: 5 }]}>{formatDate(roomDetails?.date)}</Text>
                                    </View>
                                    <View style={styles.dateRow}>
                                        <MaterialCommunityIcons name="clock-outline" size={16} color={COLORS.primary} />
                                        <Text style={[styles.normalText, { paddingLeft: 5 }]}>{roomDetails?.time?.hours}:{roomDetails?.time?.minutes} </Text>
                                    </View>
                                </View>
                            </View>

                            <View style={[styles.sectionWithBorder, styles.padding10Vertical]}>
                                <Text style={[styles.headingText, styles.padding10Vertical, { color: COLORS.primary }]}>Location</Text>
                                <Text style={styles.normalText}>{roomDetails?.space?.spaceName}</Text>
                                <Text style={styles.normalText}>{roomDetails?.space?.location}</Text>
                            </View>

                            <View style={[styles.sectionWithBorder, styles.padding10Vertical]}>
                                <Text style={[styles.headingText, styles.padding10Vertical, { color: COLORS.primary }]}>Amenities & Features</Text>
                                <View style={styles.chipContainer}>
                                    {amenitiesData.map((amenity, index) => (
                                        <View
                                            key={index}
                                            style={styles.chip}
                                        >
                                            <Text style={[styles.normalText]}>
                                                {amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                                            </Text>
                                        </View>
                                    ))}


                                </View>
                            </View>
                        </View>

                        <View style={[styles.card, { marginTop: 15, padding: 10 }]}>
                            <Text style={styles.heading}>Price Details</Text>

                            <View style={styles.lowerTextContainer}>
                                <Text style={styles.lowerTextLeft}>Amount</Text>
                                <Text>₹ {roomDetails?.ticketPrice ? roomDetails?.ticketPrice : "0"}</Text>
                            </View>

                            <View style={styles.lowerTextContainer}>
                                <Text style={styles.lowerTextLeft}>Coupon discount</Text>
                                <Text>₹ 0.00</Text>
                            </View>

                            <View style={[styles.lowerTextContainer, styles.borderTopandBottom]}>
                                <Text style={styles.boldText}>Total</Text>
                                <Text style={styles.boldText}>₹ {roomDetails?.ticketPrice ? roomDetails?.ticketPrice : "0"}</Text>
                            </View>


                        </View>

                    </View>
                </View>
            </ScrollView>


            <View style={styles.stickyFooter}>
                <View style={styles.card}>
                    {roomDetails?.bookedEvent !== true ?
                        <View style={styles.priceContainer}>
                            <View style={styles.priceLeft}>
                                <Text style={styles.priceText}>Total Price</Text>
                                <Text style={styles.priceAmount}>₹ {roomDetails?.ticketPrice ? roomDetails?.ticketPrice : "0"}</Text>
                            </View>
                            <View style={styles.priceRight}>
                                <TouchableOpacity
                                    style={styles.confirmButton}
                                    // onPress={() => router.navigate({ pathname: "(pages)/Events/PayNow" })}
                                    onPress={() => roomDetails?.eventType === "Free" ? bookTicket(null, null, null, "Free") : handlePayment(roomDetails?.ticketPrice)}>
                                    {
                                        isPaymentLoading ?
                                            <ActivityIndicator size="small" color={COLORS.white} />
                                            :
                                            <Text style={styles.confirmButtonText}>{roomDetails?.eventType === "Free" ? "Book ticket for free" : "Continue to payment"}</Text>
                                    }
                                </TouchableOpacity>
                            </View>
                        </View>
                        :
                        <View style={[styles.roomInfoCard, { backgroundColor: COLORS.red }]}>
                            <Text style={[styles.heading, { color: COLORS.white, textAlign: "center" }]}>
                                Ticket is already booked
                            </Text>
                        </View>
                    }
                </View>
            </View>
        </View>
    );
}

export default RoomDetails;

const styles = StyleSheet.create({
    justifyAndAlignCenter: {
        justifyContent: "center",
        alignItems: "center"
    },
    centeredContainer: {
        // justifyContent: "center",
        alignItems: "center",
    },

    cardContainer: {
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    padding10Horizontal: {
        paddingHorizontal: 10
    },
    padding10Vertical: {
        paddingVertical: 10
    },
    card: {
        width: "95%",
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        maxWidth: dynamicSize(400),
    },
    dateRow: {
        flexDirection: "row",
        alignItems: "center"
    },

    priceContainer: {
        margin: 10,
        flexDirection: "row",
    },
    priceLeft: {
        width: "50%",
        flexDirection: "column",
    },
    priceText: {
        color: COLORS.primary,
        fontSize: dynamicSize(14),
    },
    priceAmount: {
        color: COLORS.primary,
        fontWeight: "900",
        fontSize: dynamicSize(16),
    },
    priceRight: {
        width: "50%",
        justifyContent: "center",
        alignItems: "center",
    },
    confirmButton: {
        backgroundColor: COLORS.primary,
        padding: 10,
        borderRadius: 5,
        width: "90%",
        justifyContent: "center",
        alignItems: "center",
    },
    confirmButtonText: {
        color: COLORS.white,
        fontWeight: "900",
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    stickyFooter: {
        position: "absolute",
        bottom: 40,
        height: 70,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        zIndex: 1
    },
    headingContainer: {
        width: "95%",
        paddingVertical: 15
    },
    headingText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    subHeadingText: {
        fontSize: dynamicSize(14)
    },
    sectionWithBorder: {
        paddingBottom: 10,
        borderBottomColor: COLORS.gray,
        borderBottomWidth: 1
    },
    dateAndTimeContainer: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    normalText: {
        fontSize: dynamicSize(12),
    },
    chip: {
        backgroundColor: COLORS.gray + "50",
        borderRadius: 16,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginVertical: 4,
        alignSelf: 'flex-start',

    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap', paddingVertical: 5,
        paddingHorizontal: 10
    },



    heading: {
        // color: COLORS.light_gray,
        fontSize: dynamicSize(16),
        fontWeight: "900"
    },
    upperTextContainer: {
        flexDirection: "row",
        marginTop: 5,
    },
    upperText: {
        color: COLORS.light_gray,
        fontSize: dynamicSize(12),
        paddingHorizontal: 2,
        marginTop: 5
    },
    lowerTextContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 5,
        paddingTop: 5
    },
    borderTopandBottom: {
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: COLORS.light_gray,
        marginTop: 5,
        paddingVertical: 5
    },
    lowerTextLeft: {
        color: COLORS.light_gray
    },
    lowerTextRight: {

    },
    boldText: {
        fontWeight: "900",
    },
    blackText: {
        color: COLORS.black
    },
    primaryText: {
        color: COLORS.primary
    },
    whiteText: {
        color: COLORS.white
    },
    roomInfoCard: {
    flexDirection: "column",
    padding: 10,
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: 10,
    elevation: 5,
    backgroundColor: COLORS.white
  },
});
