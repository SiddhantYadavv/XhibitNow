import { StyleSheet, Text, View, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import COLORS from '../../constants/COLOUR';
import dynamicSize from '../../../components/dynamicSize';
import { StatusBar } from 'expo-status-bar';
import CreateRoomDetail from '../../../components/companyComponents/createRoomDetail';
import CreateRoomDateAndTime from '../../../components/companyComponents/createRoomDateAndTime';
import CreateRoomVenue from '../../../components/companyComponents/createRoomVenue';
import CreateRoomTicket from '../../../components/companyComponents/createRoomTicket';
import { router, useNavigation } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { createEventApiFunction } from '../../../Service/Company/CreateEventApis';
import { toast } from 'sonner-native';
import RazorpayCheckout from 'react-native-razorpay';
import logo from "../../../assets/test.png"
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';


const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP;


const CreateEvent = () => {
    const currentDate = new Date().toISOString().split("T")[0]
    const [selectedTab, setSelectedTab] = useState("Details")
    const [isPaymentLoading, setIsPaymentLoading] = useState(false)

    const [eventData, setEventsData] = useState({
        eventName: null,
        description: null,
        category: null,
        theme: null,
        date: currentDate,
        time: { hours: null, minutes: null },
        duration: null,
        space: null,
        capacity: null,
        eventType: "Free",
        ticketPrice: null,
        discountCode: null,
        discountPercentage: null,
        spacePrice: null,
        createdBy: null
    })
    useEffect(() => {
        const fetchRoomDetails = async () => {
            const userID = await AsyncStorage.getItem('userId');
            setEventsData((prev) => ({ ...prev, createdBy: userID }));

        }
        fetchRoomDetails()
    }, []);

    const iconAndTitle = [
        {
            icon: "infocirlceo",
            title: "Details"
        },
        {
            icon: "clockcircleo",
            title: "Date and time"
        },
        {
            icon: "location-outline",
            title: "Venue"
        },
        {
            icon: "ticket-outline",
            title: "Tickets"
        }
    ];

    const handlePreviousPress = () => {
        if (selectedTab === "Details") {
            return router.back()
        }
        const currentIndex = iconAndTitle.findIndex(item => item.title === selectedTab)
        setSelectedTab(iconAndTitle[currentIndex - 1].title)
    }

    const validateFunction = (eventData) => {
        const errors = [];
        const requiredFields = [
            "eventName",
            "description",
            "category",
            "date",
            "time",
            "duration",
            "space",
            "capacity",
            "eventType",
        ];
        // Check required fields (excluding theme)
        requiredFields.forEach(field => {
            if (eventData[field] === undefined || eventData[field] === null || eventData[field] === "") {
                errors.push(`${field} is required.`);
            }
        });
        // Check time fields specifically
        if (eventData.time) {
            if (eventData.time.hours === null || eventData.time.hours === undefined) {
                errors.push("Time(Hours) is required.");
            }
            if (eventData.time.minutes === null || eventData.time.minutes === undefined) {
                errors.push("Time(Minutes) is required.");
            }
        }
        // If eventType is "Paid", ticketPrice, discountCode, discountPercentage are required
        if (eventData.eventType === "Paid") {
            if (eventData.ticketPrice === undefined || eventData.ticketPrice === null) {
                errors.push("Ticket price is required for paid events.");
            }
            if (!eventData.discountCode) {
                errors.push("Discount code is required for paid events.");
            }
            if (
                eventData.discountPercentage === undefined ||
                eventData.discountPercentage === null
            ) {
                errors.push("Discount percentage is required for paid events.");
            } else if (eventData.discountPercentage < 0 || eventData.discountPercentage > 100) {
                errors.push("Discount percentage must be between 0 and 100.");
            }
        }
        return {
            isValid: errors.length === 0,
            errors
        };
    };

    const handleNextPress = () => {
        if (selectedTab === "Tickets") {
            try {
                const result = validateFunction(eventData);

                if (!result.isValid) {
                    console.log("Validation failed:", showToastFail(result.errors[0]));
                } else {
                    // createEvent(eventData)
                    handlePayment(eventData.spacePrice)
                }
            } catch (error) {
                console.error('Failed to create space:', error);
            }
            return
        }
        const currentIndex = iconAndTitle.findIndex(item => item.title === selectedTab)
        setSelectedTab(iconAndTitle[currentIndex + 1].title)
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
                    createEvent({
                        ...eventData,
                        razorpay_order_id: verifyResponse.razorpay_order_id,
                        razorpay_payment_id: verifyResponse.razorpay_payment_id,
                        razorpay_signature: verifyResponse.razorpay_signature
                    })
                    // router.navigate({pathname:"(tabs)/Home"})
                    setIsPaymentLoading(false);
                    setTimeout(() => {
                        router.navigate({ pathname: "(pages)/Company/Activity/activityPage", params: { page: "Events" } })
                    }, 1000);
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


    //-----------------------------TAN-STACK-QUERY---------------------------------
    const { mutate: createEvent, isLoading: createEventLoading, error: createEventError } = useMutation({
        mutationFn: (data) => createEventApiFunction(data),
        onSuccess: (data) => {
            showToastSuccess("Event created successfully")
        },
        onError: (error) => {
            showToastFail(error.message);
        },
    });
    //-----------------------------------------------------------------------------


    return (
        <ScrollView style={{ flex: 1 }} overScrollMode='never'>
            <StatusBar backgroundColor={COLORS.white} hidden={false} />

            <View style={styles.createRoomContainer}>
                <View style={styles.tabsContainer}>
                    {iconAndTitle.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setSelectedTab(item.title)}
                                style={[styles.tabItem, { backgroundColor: selectedTab === item.title ? COLORS.white : COLORS.lighter_gray }]}
                            >
                                <Text style={[styles.tabText, { color: selectedTab === item.title ? COLORS.black : COLORS.dark_gray, fontWeight: selectedTab === item.title ? "bold" : "500" }]}>{item.title}</Text>
                            </TouchableOpacity>
                        )
                    })}
                </View>

                {
                    selectedTab === "Details" ? <CreateRoomDetail eventData={eventData} setEventsData={setEventsData} /> :
                        selectedTab === "Date and time" ? <CreateRoomDateAndTime eventData={eventData} setEventsData={setEventsData} /> :
                            selectedTab === "Venue" ? <CreateRoomVenue eventData={eventData} setEventsData={setEventsData} /> : <CreateRoomTicket eventData={eventData} setEventsData={setEventsData} />
                }

                <View style={styles.buttonContainer}>
                    <TouchableOpacity onPress={() => handlePreviousPress()} style={styles.prevButton}>
                        <Text style={styles.prevButtonText}>Previous</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleNextPress()} style={styles.nextButton}>

                        {
                            isPaymentLoading ?
                                <ActivityIndicator size="small" color={COLORS.white} />
                                :
                                <Text style={styles.nextButtonText}>Next</Text>
                        }
                    </TouchableOpacity>
                </View>

            </View>
        </ScrollView>
    );
};

export default CreateEvent;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    createRoomContainer: {
        paddingBottom: 100
        // width: "100%",
        // justifyContent: "center",
        // alignItems: "center",
    },
    backgroundImageUpcomingEvent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: "100%",
        width: "100%",
        overflow: 'hidden',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'black',
        opacity: 0.7,
    },
    upcomingEventContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%',
        width: '100%',
        paddingVertical: 5,
    },
    upcomingEventHeading: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 20,
        width: "100%",
        marginLeft: 10,
    },
    upcomingEventContainerWidth: {
        width: "100%",
    },
    width60: {
        width: "60%",
    },
    upcomingEventListContainer: {
        flexDirection: "row",
        // borderBottomWidth: 1,
        // borderBottomColor: COLORS.white,
        width: "100%",
        paddingVertical: 10,
        paddingHorizontal: 10,
        justifyContent: "center"
    },
    upcomingEventImage: {
        height: 60,
        width: 60,
        borderRadius: 100,
    },
    upcomingEventTextContainer: {
        paddingLeft: 10,
        justifyContent: "center",
    },
    upcomingEventRoomText: {
        color: COLORS.white,
        fontWeight: "bold",
        fontSize: 14,
    },
    upcomingEventRoomTwoText: {
        color: COLORS.white,
        fontSize: 12,
    },
    tabsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        marginVertical: dynamicSize(10),
        paddingVertical: dynamicSize(10),
        borderRadius: dynamicSize(5),
        justifyContent: "space-evenly",
        marginHorizontal: dynamicSize(10)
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
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: dynamicSize(40),
        marginHorizontal: dynamicSize(10)
    },
    prevButton: {
        borderWidth: 1,
        borderColor: COLORS.gray,
        backgroundColor: COLORS.lighter_gray,
        paddingVertical: dynamicSize(10),
        width: dynamicSize(100),
        borderRadius: dynamicSize(5),
    },
    nextButton: {
        borderWidth: 1,
        borderColor: COLORS.gray,
        backgroundColor: COLORS.primary,
        paddingVertical: dynamicSize(10),
        width: dynamicSize(100),
        borderRadius: dynamicSize(5),
    },
    prevButtonText: {
        textAlign: "center",
        color: COLORS.dark_gray,
    },
    nextButtonText: {
        textAlign: "center",
        color: COLORS.white,
    },
});
