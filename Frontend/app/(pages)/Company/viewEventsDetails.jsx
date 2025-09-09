import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import COLORS from '../../constants/COLOUR'
import dynamicSize from '../../../components/dynamicSize'
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { router, useLocalSearchParams } from 'expo-router';

const ViewEventsDetails = () => {

    const data = useLocalSearchParams()
    const facilities = ['Free Wi-Fi', 'Food and Beverage Stands', 'On-site Parking', 'Charging Stations', 'Networking Lounges']

    return (
        <ScrollView style={styles.mainContainer} overScrollMode='never'>

            <View style={styles.bottomMarginView}>

                <View style={styles.topContainer}>
                    <View style={styles.topContainerRow}>
                        <View style={{width:"65%"}}>
                            <Text style={styles.eventTitle}>{data.name}</Text>
                            <Text style={styles.eventDescription}>{data.description}</Text>
                        </View>
                        <View style={{justifyContent:"center"}}>
                        <View style={styles.buttonRow}>
                            <TouchableOpacity onPress={()=>router.navigate({pathname:"(pages)/Company/registerExibitor"})} style={styles.registerButton}>
                                <FontAwesome6 name="calendar-check" size={dynamicSize(16)} color={COLORS.white} />
                                <Text style={styles.registerButtonText}>Register</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.shareButton}>
                                <FontAwesome name="share" size={dynamicSize(16)} color={COLORS.primary} />
                            </TouchableOpacity>
                        </View>
                        </View>
                    </View>
                    <Image style={styles.eventImage} source={{ uri: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' }} />
                </View>

                <View style={styles.midContainer}>
                    <View style={styles.infoContainer}>
                        <Text style={styles.sectionTitle}>Event details</Text>
                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="clipboard-text-outline" size={dynamicSize(20)} color={COLORS.primary} />
                            <Text style={styles.infoTitle}>Description</Text>
                        </View>
                        <Text style={styles.infoText}>{data.mainDescription}</Text>
                    </View>
                    <View style={styles.infoContainer}>
                        <View style={styles.infoRow}>
                            <FontAwesome5 name="calendar-alt" size={dynamicSize(18)} color={COLORS.primary} />
                            <Text style={styles.infoTitle}>Date & Time</Text>
                        </View>
                        <View style={styles.dateTimeRow}>
                            <View style={styles.dateTimeItem}>
                                <FontAwesome5 name="calendar-alt" size={dynamicSize(18)} color={COLORS.light_gray} />
                                <Text style={styles.dateTimeText}>{data.date}</Text>
                            </View>
                            <View style={styles.dateTimeItem}>
                                <FontAwesome6 name="clock-four" size={dynamicSize(18)} color={COLORS.light_gray} />
                                <Text style={styles.dateTimeText}>{data.time}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.infoContainer}>
                        <View style={styles.infoRow}>
                            <Ionicons name="location-outline" size={dynamicSize(20)} color={COLORS.primary} />
                            <Text style={styles.infoTitle}>Location</Text>
                        </View>
                        <View style={styles.locationRow}>
                            <FontAwesome5 name="calendar-alt" size={dynamicSize(18)} color={COLORS.light_gray} />
                            <Text style={styles.locationText}>Main Conference Hall</Text>
                        </View>
                        <Text style={styles.locationDescription}>{data.address}</Text>
                        <View style={styles.card}>
                            {Platform !== "web" && <View style={styles.mapContainer}>
                                {/* <MapView
                                    provider={PROVIDER_GOOGLE}
                                    style={styles.map}
                                    initialRegion={{
                                        latitude: Number(data.latitude),
                                        longitude: Number(data.longitude),
                                        latitudeDelta: 0.0922,
                                        longitudeDelta: 0.0421,
                                    }}
                                >
                                    <Marker coordinate={{
                                        latitude: Number(data.latitude),
                                        longitude: Number(data.longitude)
                                    }}
                                        title={data.address}
                                    />
                                </MapView> */}
                            </View>}
                        </View>

                    </View>
                    <View style={styles.amenitiesContainer}>
                        <View style={styles.infoRow}>
                            <FontAwesome5 name="calendar-alt" size={dynamicSize(18)} color={COLORS.primary} />
                            <Text style={styles.infoTitle}>Amenities & Features</Text>
                        </View>
                        <View style={styles.facilitiesRow}>
                            {facilities?.map((item, index) => {
                                return (
                                    <View key={index} style={styles.facilityItem}>
                                        <Text style={styles.facilityText}>{item}</Text>
                                    </View>
                                )
                            })}
                        </View>
                    </View>
                </View>

                <View style={styles.midContainer}>
                    <View style={styles.upcomingContainer}>
                        <Text style={styles.upcomingText}>{data.type}</Text>
                        <Text style={styles.priceText}> {data.status === "Free" ? "Free" : "₹ " + data.price}</Text>
                    </View>
                    <View style={styles.eventSummaryContainer}>
                        <Text style={styles.sectionTitle}>Event Summary</Text>
                        <Text style={styles.eventSummaryDescription}>Quick information about this event</Text>
                        <View style={styles.eventSummaryDetails}>
                            <View style={styles.eventSummaryRow}>
                                <View style={styles.summaryItem}>
                                    <FontAwesome5 name="calendar-alt" size={dynamicSize(18)} color={COLORS.dark_gray} />
                                    <Text style={styles.summaryText}>Date</Text>
                                </View>
                                <Text style={styles.summaryText}>{data.date}</Text>
                            </View>
                            <View style={styles.eventSummaryRow}>
                                <View style={styles.summaryItem}>
                                    <AntDesign name="clockcircleo" size={dynamicSize(18)} color={COLORS.dark_gray} />
                                    <Text style={styles.summaryText}>Time</Text>
                                </View>
                                <Text style={styles.summaryText}>{data.time}</Text>
                            </View>
                            <View style={styles.eventSummaryRow}>
                                <View style={styles.summaryItem}>
                                    <Ionicons name="location-outline" size={dynamicSize(18)} color={COLORS.dark_gray} />
                                    <Text style={styles.summaryText}>Venue</Text>
                                </View>
                                <Text style={styles.summaryText}>Address</Text>
                            </View>
                            <View style={styles.eventSummaryRow}>
                                <View style={styles.summaryItem}>
                                    <Ionicons name="people-outline" size={dynamicSize(18)} color={COLORS.dark_gray} />
                                    <Text style={styles.summaryText}>Capacity</Text>
                                </View>
                                <Text style={styles.summaryText}>{data.attendees} attendees</Text>
                            </View>
                            <View style={styles.eventSummaryRow}>
                                <View style={styles.summaryItem}>
                                    <MaterialIcons name="category" size={dynamicSize(18)} color={COLORS.dark_gray} />
                                    <Text style={styles.summaryText}>Category</Text>
                                </View>
                                <Text style={styles.summaryText}>{data.time}</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.contactInfoContainer}>
                        <Text style={styles.contactTitle}>Contact Information</Text>
                        <View style={styles.contactRow}>
                            <Text style={styles.contactLabel}>Organiser: </Text>
                            <Text style={styles.contactValue}>Tech investor association</Text>
                        </View>
                        <View style={styles.contactRow}>
                            <Text style={styles.contactLabel}>Email: </Text>
                            <Text style={styles.contactValue}>email@email.com</Text>
                        </View>
                        <View style={styles.contactRow}>
                            <Text style={styles.contactLabel}>Phone: </Text>
                            <Text style={styles.contactValue}>+91 99877627137</Text>
                        </View>
                        <View style={styles.payNowContainer}>
                            <TouchableOpacity style={styles.payNowButton}>
                                <Text style={styles.payNowButtonText}>Pay Now</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

            </View>

        </ScrollView>
    )
}

export default ViewEventsDetails

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: COLORS.white,
        padding: dynamicSize(10),
    },
    bottomMarginView: {
        marginBottom: dynamicSize(110),
    },
    topContainer: {},
    topContainerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    eventTitle: {
        fontSize: dynamicSize(16),
        fontWeight: "bold",
    },
    buttonRow: {
        flexDirection: "row",
    },
    registerButton: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.primary,
        padding: dynamicSize(5),
        borderRadius: dynamicSize(5),
        flexDirection: "row",
    },
    registerButtonText: {
        color: COLORS.white,
        fontSize: dynamicSize(12),
        marginLeft: dynamicSize(5),
    },
    shareButton: {
        justifyContent: "center",
        alignItems: "center",
        marginLeft: dynamicSize(5),
        backgroundColor: COLORS.primaryLight,
        padding: dynamicSize(5),
        borderRadius: dynamicSize(5),
    },
    eventDescription: {
        fontSize: dynamicSize(12),
    },
    eventImage: {
        height: dynamicSize(200),
        width: "100%",
        marginTop: dynamicSize(10),
        borderRadius: dynamicSize(5),
    },
    midContainer: {
        marginTop: dynamicSize(10),
        borderColor: COLORS.gray,
        borderWidth: 1,
        borderRadius: dynamicSize(5),
    },
    infoContainer: {
        margin: dynamicSize(10),
        borderColor: COLORS.gray,
        borderBottomWidth: 1,
        paddingBottom: dynamicSize(5),
    },
    sectionTitle: {
        fontSize: dynamicSize(16),
        fontWeight: "bold",
        paddingTop: dynamicSize(10),
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingBottom: dynamicSize(5),
    },
    infoTitle: {
        fontSize: dynamicSize(14),
        fontWeight: "bold",
        color: COLORS.primary,
        paddingLeft: dynamicSize(5)
    },
    infoText: {
        color: COLORS.light_gray,
        fontSize: dynamicSize(12),
    },
    dateTimeRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: dynamicSize(5),
    },
    dateTimeItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    dateTimeText: {
        fontSize: dynamicSize(12),
        color: COLORS.light_gray,
        marginLeft: dynamicSize(5),
    },
    locationRow: {
        flexDirection: "row",
        paddingTop: dynamicSize(5),
    },
    locationText: {
        fontSize: dynamicSize(12),
        color: COLORS.light_gray,
        marginLeft: dynamicSize(5),
    },
    locationDescription: {
        fontSize: dynamicSize(12),
        paddingTop: dynamicSize(5),
        color: COLORS.light_gray,
    },
    card: {
        width: "100%",
        marginTop: 15,
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        maxWidth: dynamicSize(400),
        marginBottom: dynamicSize(10),
    },
    mapContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        height: dynamicSize(200),
        width: "100%",
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    amenitiesContainer: {
        margin: dynamicSize(10),
        paddingBottom: dynamicSize(5),
    },
    facilitiesRow: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    facilityItem: {
        borderWidth: 1,
        borderColor: COLORS.gray,
        margin: dynamicSize(5),
        borderRadius: dynamicSize(50),
        paddingVertical: dynamicSize(5),
        paddingHorizontal: dynamicSize(10),
        backgroundColor: COLORS.lighter_gray,
    },
    facilityText: {
        color: COLORS.dark_gray,
        fontSize: dynamicSize(12),
    },
    upcomingContainer: {
        justifyContent: "space-between",
        flexDirection: "row",
        paddingHorizontal: dynamicSize(10),
        paddingTop: dynamicSize(10),
    },
    upcomingText: {
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        borderWidth: 1,
        borderColor: COLORS.gray,
        borderRadius: dynamicSize(50),
        fontSize: dynamicSize(12),
    },
    priceText: {
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        borderWidth: 1,
        borderColor: COLORS.gray,
        borderRadius: dynamicSize(50),
        fontSize: dynamicSize(12),
    },
    eventSummaryContainer: {
        marginHorizontal: dynamicSize(10),
        borderBottomWidth: 1,
        borderColor: COLORS.gray,
        paddingBottom: dynamicSize(20),
        marginBottom: dynamicSize(20),
    },
    eventSummaryDescription: {
        fontSize: dynamicSize(12),
        color: COLORS.light_gray,
        paddingTop: dynamicSize(5),
    },
    eventSummaryDetails: {
        marginHorizontal: dynamicSize(10),
    },
    eventSummaryRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: dynamicSize(5),
    },
    summaryItem: {
        flexDirection: "row",
        alignItems: "center",
    },
    summaryText: {
        fontSize: dynamicSize(14),
        paddingLeft: dynamicSize(5),
    },
    contactInfoContainer: {
        paddingHorizontal: dynamicSize(10),
    },
    contactTitle: {
        fontWeight: "bold",
        fontSize: dynamicSize(16),
    },
    contactRow: {
        flexDirection: "row",
        paddingTop: dynamicSize(5),
    },
    contactLabel: {
        fontWeight: "bold",
        fontSize: dynamicSize(14),
    },
    contactValue: {
        fontSize: dynamicSize(14),
    },
    payNowContainer: {
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    },
    payNowButton: {
        backgroundColor: COLORS.primary,
        borderRadius: dynamicSize(5),
        paddingVertical: dynamicSize(10),
        width: "95%",
        marginVertical: dynamicSize(20),
    },
    payNowButtonText: {
        color: COLORS.white,
        textAlign: "center",
    },
});
