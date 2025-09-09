import { StyleSheet, Text, View, Dimensions, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import COLORS from '../../constants/COLOUR'
import dynamicSize from '../../../components/dynamicSize';

const height = Dimensions.get('window').height;

const Notifications = () => {

    const notifications = [
        {
            name: "Order Shipped",
            description: "Your order #1234 has been shipped and is on its way.",
            time: "1 hour ago",
        },
        {
            name: "New Message",
            description: "You have received a new message from Alex.",
            time: "2 hours ago",
        },
        {
            name: "Payment Received",
            description: "We have received your payment of $49.99.",
            time: "3 hours ago",
        },
        {
            name: "Password Changed",
            description: "Your password was successfully updated.",
            time: "5 hours ago",
        },
        {
            name: "Friend Request",
            description: "John Doe sent you a friend request.",
            time: "6 hours ago",
        },
        {
            name: "Event Reminder",
            description: "Don't forget your meeting at 3:00 PM today.",
            time: "8 hours ago",
        },
        {
            name: "App Update",
            description: "Version 2.1.0 is now available for download.",
            time: "12 hours ago",
        },
        {
            name: "Weekly Report",
            description: "Your weekly activity report is now ready.",
            time: "1 day ago",
        },
        {
            name: "Subscription Expiring",
            description: "Your subscription will expire in 3 days.",
            time: "2 days ago",
        },
        {
            name: "Security Alert",
            description: "New login detected from a different device.",
            time: "3 days ago",
        },
    ];

    return (
        <View style={styles.mainContainer}>
            <FlatList
                data={notifications}
                keyExtractor={(_, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <TouchableOpacity key={index} style={styles.cardContainer}>
                        <Text style={styles.nameText}>{item.name}</Text>
                        <Text style={styles.descriptionText}>{item.description}</Text>
                        <Text style={styles.timeText}>{item.time}</Text>
                    </TouchableOpacity>
                )} />
        </View>
    )
}

export default Notifications

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: COLORS.white,
        minHeight: height,
        padding: dynamicSize(10),
        paddingBottom: dynamicSize(100)
    },
    cardContainer: {
        borderWidth: 1,
        borderColor: COLORS.gray,
        borderRadius: dynamicSize(5),
        padding: dynamicSize(10),
        marginTop: dynamicSize(10),
    },
    nameText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    descriptionText: {
        paddingVertical: dynamicSize(5)
    },
    timeText: {
        fontSize: dynamicSize(12)
    }
})