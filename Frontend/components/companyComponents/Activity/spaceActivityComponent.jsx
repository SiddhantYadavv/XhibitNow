import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import COLORS from '../../../app/constants/COLOUR';
import { useQuery } from '@tanstack/react-query';
import { fetchSpaceBookingData } from '../../../Service/Company/activityApis';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


const SpaceActivityComponent = () => {

    const [userId, setUserId] = useState(null)

    useEffect(() => {

        const fetchUserId = async () => {
            const Id = await AsyncStorage.getItem("userId")
            setUserId(Id)
        }
        fetchUserId()

    }, [])


    const { data: spaceData = [], isLoading: spaceLoading, error: spaceError } = useQuery({
        queryKey: ["space"],
        queryFn: () => fetchSpaceBookingData(userId),
        enabled: !!userId
    })

    const formattedDate = (dateString) => {
        return new Date(dateString).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formattedTime = (dateString) => {
        return new Date(dateString).toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.name}>{item?.location}</Text>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Space Name: </Text>
                <Text>{item?.spaceName}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Creation Date: </Text>
                <Text>{formattedDate(item?.createdAt)} at {formattedTime(item?.createdAt)}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Rooms: </Text>
                <Text>{item?.totalRooms}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Rent: </Text>
                <Text style={styles.price}> ₹ {item?.totalPrice}</Text>
            </View>
        </View>
    );

    return (
        <View style={{}}>
            {spaceLoading ? <ActivityIndicator size={"large"} color={COLORS.primary} /> :
                <FlatList
                    data={spaceData}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.container}
                />}
        </View>
    )
}

export default SpaceActivityComponent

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