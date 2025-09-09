import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import dynamicSize from '../../dynamicSize'
import COLORS from '../../../app/constants/COLOUR'
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';

const RecentEvent = () => {
    const eventData = [
        {
            name: "Tech Conference 2025",
            date: "2025-06-15",
            attendees: 350
        },
        {
            name: "Future Innovators Summit",
            date: "2025-08-22",
            attendees: 500
        },
        {
            name: "AI & Robotics Expo",
            date: "2025-10-10",
            attendees: 420
        }
    ]

    return (
        <View style={styles.mainContainer}>
            <View style={styles.header}>
                <Text style={styles.headerText}>Recent Event</Text>
            </View>
            <View style={styles.eventList}>
                {eventData.map((item, index) => {
                    return (
                        <View key={index} style={styles.eventContainer}>
                            <View>
                                <Text style={styles.eventName}>{item.name}</Text>
                                <View style={styles.eventInfoRow}>
                                    <View style={styles.iconTextRow}>
                                        <AntDesign name="calendar" size={dynamicSize(14)} color="black" />
                                        <Text style={styles.eventMetaText}>{item.date}</Text>
                                    </View>
                                    <View style={styles.iconTextRow}>
                                        <Feather name="users" size={dynamicSize(14)} color="black" />
                                        <Text style={styles.eventMetaText}>{item.attendees}</Text>
                                    </View>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.detailsButton}>
                                <Text style={styles.detailsText}>Details</Text>
                                <Feather name="arrow-right-circle" size={dynamicSize(16)} color={COLORS.light_gray} />
                            </TouchableOpacity>
                        </View>
                    )
                })}
            </View>
        </View>
    )
}

export default RecentEvent

const styles = StyleSheet.create({
    mainContainer: {
        marginHorizontal: dynamicSize(10),
        backgroundColor: COLORS.white,
        borderRadius: dynamicSize(5),
        marginTop:dynamicSize(10)
    },
    header: {
        margin: dynamicSize(10),
        borderBottomWidth: 1,
        paddingBottom: dynamicSize(10),
        marginBottom: dynamicSize(10)
    },
    headerText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    eventList: {
        marginHorizontal: dynamicSize(10)
    },
    eventContainer: {
        flexDirection: "row",
        justifyDirection: "space-between",
        marginBottom: dynamicSize(10),
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lighter_gray,
        paddingBottom: dynamicSize(2),
        justifyContent: "space-between"
    },
    eventName: {
        fontWeight: "bold",
        fontSize: dynamicSize(14)
    },
    eventInfoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "70%",
        paddingVertical: dynamicSize(5)
    },
    iconTextRow: {
        flexDirection: "row",
        alignItems: "center"
    },
    eventMetaText: {
        marginLeft: dynamicSize(5),
        fontSize: dynamicSize(12),
        color: COLORS.light_gray
    },
    detailsButton: {
        flexDirection: "row",
        alignItems: "center"
    },
    detailsText: {
        fontSize: dynamicSize(14),
        color: COLORS.dark_gray,
        marginRight: dynamicSize(5)
    }
})
