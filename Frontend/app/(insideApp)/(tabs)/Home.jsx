import { StyleSheet, View, Text, TouchableOpacity, ActivityIndicator, RefreshControl, FlatList } from 'react-native';
import Header from '../../../components/headerNew';
import COLORS from '../../constants/COLOUR';
import dynamicSize from '../../../components/dynamicSize';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { StatusBar } from 'expo-status-bar';
import EventCardCompany from '../../../components/companyComponents/Events/EventCardCompany';
import AntDesign from '@expo/vector-icons/AntDesign';
// import { useQuery } from "@tanstack/react-query"
// import { fetchEvents } from '../../../Service/User/eventServiceApi';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { router } from 'expo-router';


const Event = () => {
    const [page, setPage] = useState(1);
    const [hasMoreData, setHasMoreData] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);

    const [userId, setUserId] = useState(null);
    const [eventsData, setEventsData] = useState([]);
    const [eventsLoading, setEventsLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        init();
    }, []);

    const init = async () => {
        const id = await AsyncStorage.getItem('userId');
        if (id) {
            setUserId(id);
            await getEvents(1, id, true); // fetch first page
        } else {
            console.error("User ID not found in AsyncStorage");
        }
    };

    const getEvents = async (pageToLoad = 1, id = userId, replace = false) => {
        try {
            const url = `${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/event/getAllEvent`;
            const response = await axios.get(url, {
                params: {
                    page: pageToLoad,
                    limit: 10,
                    userId: id
                }
            });
            const newEvents = response?.data?.data?.events || [];

            if (replace) {
                setEventsData(newEvents); // replace existing on refresh
            } else {
                setEventsData(prev => [...prev, ...newEvents]); // append for pagination
            }
            setHasMoreData(newEvents.length === 10);
            setPage(pageToLoad);
        } catch (error) {
            console.error("Error fetching events:", error);
        } finally {
            setEventsLoading(false);
            setRefreshing(false);
            setLoadingMore(false);
        }
    };

    const handleLoadMore = async () => {
        if (loadingMore || !hasMoreData) return;
        setLoadingMore(true);
        await getEvents(page + 1);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await getEvents(1, userId, true);
    };

    //-----------------------------TAN-STACK-QUERY---------------------------------
    // const { data: eventsDatas = [], isLoading: eventsLoadings, error: eventError } = useQuery({
    //     queryKey: ['events', userId],
    //     queryFn: () => fetchEvents(userId),
    //     refetchOnWindowFocus: false,
    //     refetchOnMount: false,
    //     refetchOnReconnect: false,
    //     retry: 1,
    //     staleTime: 1000 * 60 * 5, // 5 minutes
    // });
    //-----------------------------------------------------------------------------

    return (

        <View style={styles.container}>
            <StatusBar hidden={false} backgroundColor={COLORS.white} />
            <View style={styles.justifyAndAlignCenter}>

                {!eventsLoading ?
                    (
                        eventsData.length > 0 ? (
                            <FlatList
                                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                                overScrollMode='never'
                                ListHeaderComponent={<Header heading={"FIND MEETING ROOMS"} subHeading={"Versatile rooms for every business event, equipped with modern amenities"} />}
                                data={eventsData}
                                keyExtractor={(_, index) => index.toString()}
                                showsVerticalScrollIndicator={false}
                                renderItem={(item, index) => <EventCardCompany key={index} event={item.item} />}
                                onEndReached={handleLoadMore}
                                onEndReachedThreshold={0.5}
                                ListFooterComponent={loadingMore ? <ActivityIndicator size="large" style={{ margin: 10 }} color={COLORS.primary} /> : null}
                            />
                        ) : (
                            <View style={[styles.centeredContainer, { height: dynamicSize(300) }]}>
                                <FontAwesome5 name="exclamation-triangle" size={24} color={COLORS.primary} />
                                <Text style={{ color: COLORS.primary, fontWeight: 'bold', marginTop: 10 }}>
                                    No events found
                                </Text>
                            </View>
                        )
                    ) : (
                        <View style={[styles.centeredContainer, { height: dynamicSize(300) }]}>
                            <ActivityIndicator size="large" color={COLORS.primary} />
                            <Text style={{ color: COLORS.primary, fontWeight: 'bold', marginTop: 10 }}>
                                Loading events...
                            </Text>
                        </View>
                    )}


            </View>


            <TouchableOpacity onPress={() => router.navigate({ pathname: "(pages)/Company/createEvent" })} style={[styles.justifyAndAlignCenter, styles.plusButton]}>
                <AntDesign name="plussquare" size={44} color={COLORS.primary} />
            </TouchableOpacity>

        </View>
    );
};

export default Event;

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    centeredContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    cardContainer: {
        width: "100%",
    },
    card: {
        margin: 15,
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
    addressContainer: {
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
        flexDirection: "row",
        padding: 5
    },
    dateTimeContainer: {
        flexDirection: "column",
        width: "60%",
        padding: 5,
    },
    dateText: {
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
    timeText: {
        fontWeight: "900",
        marginTop: 5
    },
    bookButtonContainer: {
        width: "40%",
        justifyContent: "center",
        alignItems: "center"
    },
    bookButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 5
    },
    bookButtonText: {
        color: COLORS.white,
        fontWeight: "900",
        paddingHorizontal: 10,
    },
    justifyAndAlignCenter: {
        justifyContent: "center",
        alignItems: "center",
    },
    plusButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        zIndex: 1,
        backgroundColor: "white"
    }
});
