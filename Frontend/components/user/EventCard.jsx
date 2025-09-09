import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react'
import dynamicSize from '../dynamicSize';
import COLORS from '../../app/constants/COLOUR';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const EventCard = ({ event }) => {
    return (
        <View style={styles.centeredContainer}>
            <View style={styles.cardContainer}>
                <View style={styles.card}>
                    {/* <Image
                        source={{ uri: 'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' }}
                        style={styles.cardImage}
                    /> */}
                    <View style={styles.infoUpper}>
                        <View style={styles.leftColumn}>
                            <View style={styles.roomInfo}>
                                <Text style={styles.roomNumber}>C1</Text>
                                <Text style={styles.roomLabel}>Room</Text>
                            </View>
                            {/* <View style={styles.capacityControl}>
                                <View style={styles.capacityContainer}>
                                    <TouchableOpacity style={styles.capacityButton}>
                                        <Text style={styles.capacityText}>-</Text>
                                    </TouchableOpacity>
                                    <View style={styles.capacityValueContainer}>
                                        <Text style={styles.capacityValue}>15</Text>
                                    </View>
                                    <TouchableOpacity style={styles.capacityButton}>
                                        <Text style={styles.capacityText}>+</Text>
                                    </TouchableOpacity>
                                </View>
                            </View> */}
                        </View>
                        <View style={styles.rightColumn}>
                            <Text style={styles.roomTitle}>{event?.eventName}</Text>
                            <View style={styles.detailsContainer}>
                                <View style={styles.rowContainer}>
                                    <FontAwesome5 name="map-pin" size={15} color={COLORS.light_gray} />
                                    <Text style={styles.addressText}>{event?.space?.location}</Text>
                                </View>
                                <View style={styles.iconsContainer}>
                                    <View style={styles.iconRow}>
                                        <MaterialCommunityIcons name="television" size={15} color="black" />
                                        <FontAwesome5 name="wifi" size={12} color="black" />
                                        <MaterialCommunityIcons name="projector" size={15} color="black" />
                                        <MaterialCommunityIcons name="projector-screen-outline" size={15} color="black" />
                                    </View>
                                    <Text style={styles.priceText}>$ {event?.ticketPrice}</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={styles.infoLower}>
                        <View style={styles.dateTimeContainer}>
                            <View style={styles.rowContainer}>
                                <Text style={styles.boldText}>Date: </Text>
                                <Text style={styles.dateText}>{event?.date.split("T")[0]}</Text>
                            </View>
                            <View style={styles.rowContainer}>
                                <Text style={styles.boldText}>Time Slots: </Text>
                                <Text style={styles.timeText}>{event?.time?.hours}:{event?.time?.minutes}</Text>
                            </View>

                        </View>
                        <View style={styles.bookButtonContainer}>
                            <TouchableOpacity onPress={() => router.navigate({ pathname: "(pages)/Events/EventDetails", params: { id: event?._id } })} style={styles.bookButton}>
                                <Text style={styles.bookButtonText}>Book Event</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default EventCard

const styles = StyleSheet.create({
    centeredContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    cardContainer: {
        width: "100%",
    },
    card: {
        marginHorizontal: 15,
        marginTop: 15,
        backgroundColor: '#fff',
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5, // for Android shadow
        maxWidth: dynamicSize(400),
    },
    cardImage: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    infoUpper: {
        width: "100%",
        padding: 5,
        // borderBottomWidth: 1,
        // borderStyle: "dashed",
        flexDirection: "row"
    },
    leftColumn: {
        flexDirection: "column",
        width: "25%",
        borderRightWidth: 2,
        borderColor: COLORS.dark_gray
    },
    roomInfo: {
        flexDirection: "column",
        alignItems: "center"
    },
    roomNumber: {
        fontWeight: '900',
        fontSize: 20
    },
    roomLabel: {
        color: COLORS.dark_gray,
        fontWeight: "bold"
    },
    capacityControl: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 5
    },
    capacityContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        padding: 5,
        borderRadius: 5
    },
    capacityButton: {
        borderWidth: 1,
        paddingHorizontal: 5,
        borderRadius: 5,
        borderColor: COLORS.light_gray
    },
    capacityText: {
        color: COLORS.light_gray
    },
    capacityValueContainer: {
        paddingHorizontal: 5
    },
    capacityValue: {
        color: COLORS.light_gray
    },
    rightColumn: {
        flexDirection: "column",
        paddingHorizontal: 5,
        width: "75%",
        justifyContent: "space-between"
    },
    roomTitle: {
        fontWeight: '900',
        fontSize: 16,
        flexWrap: "wrap"
    },
    detailsContainer: {
        flexDirection: "column"
    },
    rowContainer: {
        flexDirection: "row"
    },
    addressText: {
        color: COLORS.light_gray,
        fontSize: 12,
        paddingHorizontal: 2
    },
    iconsContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    iconRow: {
        flexDirection: "row",
        paddingVertical: 5,
        width: "45%",
        justifyContent: "space-evenly",
        alignItems: "center"
    },
    priceText: {
        color: COLORS.primary,
        fontWeight: "900"
    },
    infoLower: {
        flexDirection: "column",
        padding: 5
    },
    dateTimeContainer: {
        flexDirection: "row",
        width: "100%",
        padding: 5,
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderColor: COLORS.light_gray,
        borderStyle: "dashed"
    },
    boldText: {
        fontWeight: "900"
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: COLORS.light_gray,
        width: "60%",
        borderRadius: 2,
        paddingVertical: 5,
        paddingHorizontal: 10,
        justifyContent: "space-between",
        flexDirection: "row",
    },
    inputPlaceholder: {
        color: COLORS.light_gray,
        fontSize: 12
    },
   
    bookButtonContainer: {
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 10

    },
    bookButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 5,
        width: "90%",
    },
    bookButtonText: {
        color: COLORS.white,
        fontWeight: "900",
        textAlign: "center"
    }
})