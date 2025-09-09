import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Platform, TextInput, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import COLORS from '../../app/constants/COLOUR';
import dynamicSize from '../../components/dynamicSize';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useQuery } from "@tanstack/react-query"
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { fetchSpaces } from '../../Service/Company/CreateEventApis';


const CreateRoomVenue = ({ eventData, setEventsData }) => {

    const [refreshSpaceList, setRefreshSpaceList] = useState(true)

    //-----------------------------TAN-STACK-QUERY---------------------------------
    const { data: spaceData = [], isLoading: spaceLoading, error: spaceError } = useQuery({
        queryKey: ['spaces', refreshSpaceList],
        queryFn: () => fetchSpaces(),
    });
    //-----------------------------------------------------------------------------


    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <Text style={styles.title}>Venue</Text>
                {/* <TouchableOpacity onPress={() => router.navigate({ pathname: "(pages)/Company/availableRooms" })} style={styles.availableRoomBtn}>
                    <Text style={styles.availableRoomText}>Available Rooms</Text>
                </TouchableOpacity> */}
            </View>
            <Text onPress={() => setRefreshSpaceList(!refreshSpaceList)} style={styles.subTitle}>Venue</Text>
            <TextInput editable={false} style={styles.TextInput} placeholder='Choose a location' />

            {
                spaceLoading ?
                    <ActivityIndicator color={COLORS.primary} size={"large"} />
                    :
                    <View style={styles.ScrollViewContainer}>
                        <ScrollView nestedScrollEnabled horizontal showsHorizontalScrollIndicator={false} overScrollMode='never'>
                            {spaceData.length === 0 ?
                                <Text style={styles.textTwo}>No spaces to show</Text>
                                :
                                spaceData.map((item, index) => {
                                    return (
                                        <View
                                            key={index}
                                            style={[styles.cardContainer, { backgroundColor: item._id === eventData.space ? COLORS.primaryLight : COLORS.lighter_gray }]}>
                                            <View style={styles.cardHeader}>
                                                <Text style={styles.cardName}>{item.spaceName}</Text>
                                                {/* <Text style={styles.availabilityText}>{item.availability}</Text> */}
                                            </View>
                                            <View style={styles.locationRow}>
                                                <EvilIcons style={styles.locationIcon} name="location" size={dynamicSize(24)} color="black" />
                                                <Text style={styles.locationText}>{item.location}</Text>
                                            </View>
                                            <View style={styles.capacityPriceRow}>
                                                <View style={styles.capacityRow}>
                                                    <MaterialIcons name="other-houses" style={styles.capacityIcon} size={dynamicSize(20)} color="black" />
                                                    <Text style={styles.capacityText}>{item.totalRooms}</Text>
                                                </View>
                                                <Text style={styles.priceText}>₹{item.totalPrice}</Text>
                                            </View>
                                            <ScrollView nestedScrollEnabled horizontal style={styles.facilitiesContainer}>
                                                {item?.spaceAmenities.length > 0 ?
                                                    item?.spaceAmenities?.map((facility, index) => {
                                                        return (
                                                            <View key={index} style={styles.facilityItem}>
                                                                <Text style={styles.facilityText}>{facility}</Text>
                                                            </View>
                                                        );
                                                    }) : <Text>No amenities available with space</Text>}
                                            </ScrollView>
                                            <TouchableOpacity
                                                onPress={() => {
                                                    setEventsData((prev) => ({ ...prev, space: item._id, spacePrice: item.totalPrice }))
                                                }}
                                                style={{ backgroundColor: COLORS.primary, marginHorizontal: dynamicSize(20), paddingVertical: dynamicSize(5), borderRadius: dynamicSize(5) }}>
                                                <Text style={{ color: COLORS.white, fontSize: dynamicSize(12), textAlign: "center", fontWeight: "bold" }}>Select this space</Text>
                                            </TouchableOpacity>
                                        </View>
                                    );
                                })}
                        </ScrollView>
                    </View>

            }

            <View style={styles.mapCard}>
                {Platform !== "web" && (
                    <View style={[styles.mapContainer, { height: 200, width: "100%" }]}>
                        {/* <MapView
                            provider={PROVIDER_GOOGLE}
                            style={styles.map}
                            initialRegion={{
                                latitude: 28.628454,
                                longitude: 77.376945,
                                latitudeDelta: 0.0922,
                                longitudeDelta: 0.0421,
                            }}
                        >
                            <Marker coordinate={{
                                latitude: 28.628454,
                                longitude: 77.376945
                            }}
                                title="Sector 63, H-15"
                            />
                        </MapView> */}
                    </View>
                )}
            </View>

        </View>
    );
};

export default CreateRoomVenue;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingTop: dynamicSize(20),
        paddingHorizontal: dynamicSize(10),
    },
    titleContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    availableRoomBtn: {
        padding: dynamicSize(10),
        borderRadius: dynamicSize(5),
        backgroundColor: COLORS.primary
    },
    availableRoomText: {
        color: COLORS.white,
        fontSize: dynamicSize(12),
        fontWeight: "bold"
    },
    TextInput: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.gray,
        borderRadius: dynamicSize(5),
        marginVertical: dynamicSize(5),
        fontSize: dynamicSize(14),
        paddingLeft: dynamicSize(10)
    },
    title: {
        color: COLORS.primary,
        backgroundColor: COLORS.primaryLight,
        width: dynamicSize(100),
        textAlign: "center",
        paddingVertical: dynamicSize(5),
        paddingHorizontal: dynamicSize(20),
        borderRadius: dynamicSize(50),
        fontWeight: "bold",
    },
    subTitle: {
        fontWeight: "bold",
        fontSize: dynamicSize(16),
        paddingTop: dynamicSize(5),
    },
    row: {
        flexDirection: "row"
    },
    spaceButton: {
        borderRadius: dynamicSize(5),
        marginTop: dynamicSize(5),
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        marginRight: dynamicSize(10)
    },
    cardContainer: {
        borderRadius: dynamicSize(5),
        backgroundColor: COLORS.lighter_gray,
        marginTop: dynamicSize(5),
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        marginRight: dynamicSize(10),
        width: dynamicSize(250)
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: dynamicSize(10)
    },
    cardName: {
        fontWeight: dynamicSize(16),
        fontWeight: "bold",
        width: "60%"
    },
    availabilityText: {
        fontSize: dynamicSize(12),
        color: COLORS.primary,
        borderWidth: 1,
        borderColor: COLORS.primary,
        borderRadius: dynamicSize(50),
        paddingHorizontal: dynamicSize(5),
        paddingVertical: dynamicSize(2)
    },
    locationRow: {
        flexDirection: "row",
        marginBottom: dynamicSize(5),
        width: "70%",
    },
    locationIcon: {
        marginRight: dynamicSize(1),
        marginLeft: -5
    },
    locationText: {
        marginRight: dynamicSize(20),
        fontSize: dynamicSize(12),
    },
    capacityPriceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: dynamicSize(10),
        marginTop: dynamicSize(5)
    },
    capacityRow: {
        flexDirection: "row",
        alignItems: "center"
    },
    capacityIcon: {
        marginRight: dynamicSize(5)
    },
    capacityText: {
        fontSize: dynamicSize(14)
    },
    priceText: {
        fontSize: dynamicSize(14),
        fontWeight: "bold"
    },
    facilitiesContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: dynamicSize(10)
    },
    facilityItem: {
        borderRadius: dynamicSize(5),
        marginTop: dynamicSize(5),
        backgroundColor: COLORS.gray,
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        marginRight: dynamicSize(10)
    },
    facilityText: {
        fontSize: dynamicSize(12),
        color: COLORS.dark_gray
    },
    mapCard: {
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
    },
    mapContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    ScrollViewContainer: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    textTwo: {
        textAlign: 'center',
        marginVertical: 10,
        fontSize: 16
    }
});
