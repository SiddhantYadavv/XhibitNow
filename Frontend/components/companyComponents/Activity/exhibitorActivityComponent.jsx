import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import COLORS from '../../../app/constants/COLOUR';
import { useQuery } from '@tanstack/react-query';
import { fetchExhibitorData } from '../../../Service/Company/activityApis';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


const ExhibitorActivityComponent = () => {

    const [userId, setUserId] = useState(null)

    useEffect(() => {

        const fetchUserId = async () => {
            const Id = await AsyncStorage.getItem("userId")
            setUserId(Id)
        }
        fetchUserId()

    }, [])


    const { data: exhibitorData = [], isLoading: exhibitorLoading, error: exhibitorError } = useQuery({
        queryKey: ["exhibitors"],
        queryFn: () => fetchExhibitorData(userId),
        enabled: !!userId
    })

    const roomName = (roomArr, roomId) => {
        const filtered = roomArr.filter((item) => item._id === roomId)
        return filtered
    }

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.name}>{item?.eventId?.eventName}</Text>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Location: </Text>
                <Text>{item?.eventId?.space.location}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Event Date: </Text>
                <Text>{item?.eventId?.date} at {item?.eventId?.time.hours}:{item?.eventId?.time.minutes}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Room Name: </Text>
                <Text>{roomName(item?.eventId?.space?.roomList, item?.roomId)[0].roomName}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textHeading}>Rent: </Text>
                <Text style={styles.price}> ₹ {roomName(item?.eventId?.space?.roomList, item?.roomId)[0].price}</Text>
            </View>
        </View>
    );

    return (
        <View>
            {exhibitorLoading ? <ActivityIndicator size={"large"} color={COLORS.primary} /> :
                <FlatList
                    data={exhibitorData}
                    keyExtractor={(_, index) => index.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.container}
                />
            }
        </View>
    )
}

export default ExhibitorActivityComponent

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