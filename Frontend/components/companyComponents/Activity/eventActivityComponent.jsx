import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import COLORS from '../../../app/constants/COLOUR';
import { useQuery } from '@tanstack/react-query';
import { fetchEventCreatedData } from '../../../Service/Company/activityApis';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


const EventActivityComponent = () => {

    const [userId, setUserId] = useState(null)

    useEffect(() => {

        const fetchUserId = async () => {
            const Id = await AsyncStorage.getItem("userId")
            setUserId(Id)
        }
        fetchUserId()

    }, [])


    const { data: eventData = [], isLoading: eventLoading, error: eventError } = useQuery({
        queryKey: ["events"],
        queryFn: () => fetchEventCreatedData(userId),
        enabled: !!userId
    })

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.name}>{item?.eventName}</Text>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Location: </Text>
                <Text>{item?.space?.location}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Event Date: </Text>
                <Text>{item?.date} at {item?.time.hours}:{item?.time.minutes}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Capacity: </Text>
                <Text>{item?.capacity}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Rent: </Text>
                <Text style={styles.price}> ₹ {item?.space?.totalPrice}</Text>
            </View>
        </View>
    );

    return (
        <View>
            {eventLoading ? <ActivityIndicator size={"large"} color={COLORS.primary} /> :
                <FlatList
                    data={eventData}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.container}
                />}
        </View>
    )
}

export default EventActivityComponent

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    card: {
        backgroundColor: COLORS.white,
        padding: 16,
        marginBottom: 12,
        borderRadius: 8,
        elevation: 2,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 4,
    },
    price: {
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    row: { flexDirection: "row" },
    textHeading: {
        fontWeight: "bold",
        fontSize: 14
    }
})