import * as React from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity, Dimensions, Text, View, Alert, Platform } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, { Pagination } from "react-native-reanimated-carousel";
import dynamicSize from "../../../components/dynamicSize";
import COLORS from "../../constants/COLOUR";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import RazorpayCheckout from 'react-native-razorpay';
import logo from "../../../assets/test.png"
import { toast } from "sonner-native";
import { useNavigation } from '@react-navigation/native';
import axios from "axios";

const data = [
    {
        eventType: 'Conference',
        eventName: 'Tech Innovation Summit',
        imageUrl: 'https://www.w3schools.com/w3images/fjords.jpg',
        location: 'San Francisco, CA',
        date: '2025-05-15',
        time: '09:00 AM - 05:00 PM',
        seats: 250,
        description: 'A summit focused on the latest trends in technology and innovation.'
    },
    {
        eventType: 'Webinar',
        eventName: 'AI in Healthcare',
        imageUrl: 'https://www.w3schools.com/w3images/mountains.jpg',
        location: 'Online',
        date: '2025-02-10',
        time: '10:00 AM - 11:30 AM',
        seats: 500,
        description: 'A webinar exploring the impact of Artificial Intelligence in the healthcare sector.'
    },
    {
        eventType: 'Workshop',
        eventName: 'Intro to JavaScript',
        imageUrl: 'https://www.w3schools.com/w3images/lights.jpg',
        location: 'New York, NY',
        date: '2025-03-20',
        time: '02:00 PM - 05:00 PM',
        seats: 30,
        description: 'A hands-on workshop to learn the basics of JavaScript for beginners.'
    },
    {
        eventType: 'Seminar',
        eventName: 'Future of Renewable Energy',
        imageUrl: 'https://www.w3schools.com/w3images/forest.jpg',
        location: 'Los Angeles, CA',
        date: '2025-04-05',
        time: '09:30 AM - 12:00 PM',
        seats: 150,
        description: 'A seminar discussing the future of renewable energy and sustainability.'
    },
    {
        eventType: 'Networking',
        eventName: 'Marketing Professionals Meetup',
        imageUrl: 'https://www.w3schools.com/w3images/rock.jpg',
        location: 'Chicago, IL',
        date: '2025-06-12',
        time: '06:00 PM - 08:00 PM',
        seats: 100,
        description: 'An informal networking event for marketing professionals to meet and share insights.'
    },
    {
        eventType: 'Webinar',
        eventName: 'Cybersecurity Best Practices',
        imageUrl: 'https://www.w3schools.com/w3images/forest.jpg',
        location: 'Online',
        date: '2025-07-01',
        time: '11:00 AM - 01:00 PM',
        seats: 800,
        description: 'A webinar focused on best practices in cybersecurity to protect your business and data.'
    },
    {
        eventType: 'Conference',
        eventName: 'Data Science Expo',
        imageUrl: 'https://www.w3schools.com/w3images/fjords.jpg',
        location: 'Austin, TX',
        date: '2025-08-20',
        time: '08:00 AM - 04:00 PM',
        seats: 500,
        description: 'A conference bringing together data scientists to explore new developments in the field.'
    },
    {
        eventType: 'Workshop',
        eventName: 'Mobile App Development',
        imageUrl: 'https://www.w3schools.com/w3images/lights.jpg',
        location: 'Seattle, WA',
        date: '2025-09-10',
        time: '01:00 PM - 05:00 PM',
        seats: 25,
        description: 'A workshop designed to teach participants how to develop mobile apps using modern technologies.'
    },
    {
        eventType: 'Seminar',
        eventName: 'Sustainability and Business',
        imageUrl: 'https://www.w3schools.com/w3images/rock.jpg',
        location: 'Denver, CO',
        date: '2025-10-15',
        time: '10:00 AM - 12:00 PM',
        seats: 120,
        description: 'A seminar on the integration of sustainability into business practices and its long-term benefits.'
    },
    {
        eventType: 'Networking',
        eventName: 'Startup Entrepreneurs Networking',
        imageUrl: 'https://www.w3schools.com/w3images/mountains.jpg',
        location: 'Miami, FL',
        date: '2025-11-05',
        time: '05:00 PM - 07:00 PM',
        seats: 150,
        description: 'A networking event for startup entrepreneurs to connect, share ideas, and explore opportunities.'
    }
];

const width = Dimensions.get("window").width;

const PayNow = () => {

    const ref = React.useRef(null);
    const navigation = useNavigation();
    const progress = useSharedValue(0);

    const onPressPagination = (index) => {
        ref.current?.scrollTo({
            count: index - progress.value,
            animated: true,
        });
    };

    const showToastSuccess = (text) => {
        toast.success(text)
    };
    const showToastFail = (text) => {
        toast.error(text)
    };

    const createOrder = async () => {
        try {
            const response = await axios.post(`${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/payment/createOrder`, { amount: 100 });
            // showToastSuccess(response.data.data.id)
            return response.data;
        } catch (error) {
            console.error('Error creating order:', error);
        }
    };

    const handlePayment = async () => {

       try {
         const orderData = await createOrder()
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
             amount: '5000',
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
             .then(async(response) => {

                 return await axios.post(`${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/payment/verifyPayment`, {
                     razorpay_order_id: response.razorpay_order_id,
                     razorpay_payment_id: response.razorpay_payment_id,
                     razorpay_signature: response.razorpay_signature,
                 });
             })
             .then((verifyResponse) => {
                 showToastSuccess("Payment Success")
             })
             .catch((error) => {
                 showToastFail("Payment Failed")
             });
 
       } catch (error) {
          showToastFail('Order creation failed');
       }

    };

    return (
        <ScrollView overScrollMode="never" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
            <View style={styles.centeredContainer}>
                <View>
                    <Carousel
                        ref={ref}
                        width={width}
                        height={Platform.OS === "web" ? width / 5 : width / 2}
                        data={data}
                        onProgressChange={progress}
                        renderItem={({ item, index }) => (
                            <View style={styles.carouselItem}>
                                <Image source={{ uri: item.imageUrl }} style={styles.carouselImage} />
                            </View>
                        )}
                    />
                    <TouchableOpacity style={styles.backButton}
                         onPress={() => router.back()}
                    >
                        <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                </View>

                <Pagination.Basic
                    progress={progress}
                    data={data}
                    dotStyle={styles.paginationDot}
                    containerStyle={styles.paginationContainer}
                    onPress={onPressPagination}
                />

                <View style={styles.cardContainer}>


                    <View style={styles.card}>
                        <Text style={styles.heading}>Conference meeting rooms</Text>
                        <View style={styles.upperTextContainer}>
                            <View style={{ marginTop: 5 }}>
                                <FontAwesome5 name="map-pin" size={15} color={COLORS.light_gray} />
                            </View>
                            <Text style={styles.upperText}>123, MG Road, Kormangla, Bengaluru, Karnataka - 560095, India</Text>
                        </View>
                        <Text style={styles.upperText}>05th feb 2025 | 1 day </Text>
                        <Text style={styles.upperText}>Timing : 09:00 - 12:00 </Text>
                        <Text style={styles.upperText}>Price : 1500/Hour </Text>

                    </View>

                    <View style={styles.card}>
                        <Text style={styles.heading}>Price Details</Text>

                        <View style={styles.lowerTextContainer}>
                            <Text style={styles.lowerTextLeft}>Amount</Text>
                            <Text>Rs 1500.00</Text>
                        </View>

                        <View style={styles.lowerTextContainer}>
                            <Text style={styles.lowerTextLeft}>Coupon discount</Text>
                            <Text>Rs 0.00</Text>
                        </View>

                        <View style={styles.lowerTextContainer}>
                            <Text style={styles.lowerTextLeft}>Tax</Text>
                            <Text>Rs 100.00</Text>
                        </View>

                        <View style={styles.lowerTextContainer}>
                            <Text style={styles.lowerTextLeft}>Security Deposit</Text>
                            <Text>Rs 0.00</Text>
                        </View>

                        <View style={[styles.lowerTextContainer, styles.borderTopandBottom]}>
                            <Text style={styles.boldText}>Total</Text>
                            <Text style={styles.boldText}>Rs 1600.00</Text>
                        </View>

                        <View style={styles.btnContainer}>
                            <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.pop(2)}>
                                <Text style={styles.primaryText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handlePayment()} style={styles.payBtn}>
                                <Text style={styles.whiteText}>Pay Now</Text>
                            </TouchableOpacity>
                        </View>


                    </View>

                </View>
            </View>
        </ScrollView>
    );
}

export default PayNow;

const styles = StyleSheet.create({
    centeredContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    carouselItem: {
        flex: 1,
        justifyContent: "center",
    },
    carouselImage: {
        height: "100%",
        width: "100%",
    },
    backButton: {
        position: "absolute",
        bottom: "70%",
        left: 10,
    },
    paginationDot: {
        backgroundColor: "rgba(0,0,0,0.2)",
        borderRadius: 50,
    },
    paginationContainer: {
        gap: 5,
        marginTop: 5,
    },
    cardContainer: {
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        width: "95%",
        marginTop: 15,
        marginHorizontal: 10,
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        maxWidth: dynamicSize(400),
        paddingVertical: 5,
        paddingHorizontal: 10
    },
    heading: {
        color: COLORS.light_gray,
        fontSize: 18,
        fontWeight: "900"
    },
    upperTextContainer: {
        flexDirection: "row",
        marginTop: 5,
    },
    upperText: {
        color: COLORS.light_gray,
        fontSize: 12,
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
    btnContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 50,
        marginBottom: 10
    },
    cancelBtn: {
        borderWidth: 1,
        borderColor: COLORS.primary,
        borderRadius: 5,
        padding: 10,
        width: "30%",
        alignItems: "center"
    },
    payBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: 5,
        padding: 10,
        width: "60%",
        alignItems: "center"
    }

});
