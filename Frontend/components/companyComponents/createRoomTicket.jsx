import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import COLORS from '../../app/constants/COLOUR';
import dynamicSize from '../../components/dynamicSize';

import TicketComponent from './ticket/ticketComponent';


const CreateRoomTicket = ({ eventData, setEventsData }) => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Tickets</Text>
            <Text style={styles.subTitle}>Ticketing Options</Text>
            <Text style={styles.configureText}>Configure ticketing and capacity settings</Text>
            {/* Multiple prop drilling happened because of change in requirements multiple times, and the UI was already created */}

            <TicketComponent eventData={eventData} setEventsData={setEventsData} />

        </View>
    )
}

export default CreateRoomTicket

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingTop: dynamicSize(20),
        paddingHorizontal: dynamicSize(10),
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
    subText: {
        fontSize: dynamicSize(12),
        paddingTop: dynamicSize(2),
    },
    locationContainer: {
        flexDirection: "row",
        alignItems: "center"
    },
    completeText: {
        fontSize: dynamicSize(12),
        marginLeft: dynamicSize(10),
        color: COLORS.white,
        backgroundColor: COLORS.green,
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        borderRadius: dynamicSize(50)
    },
    configureText: {
        fontSize: dynamicSize(12),
        paddingTop: dynamicSize(2),
        color: COLORS.light_gray
    },
    tabsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        marginVertical: dynamicSize(10),
        paddingVertical: dynamicSize(10),
        borderRadius: dynamicSize(5),
        justifyContent: "space-evenly"
    },
    tabItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: dynamicSize(5),
        paddingHorizontal: dynamicSize(10),
        borderRadius: dynamicSize(5)
    },
    tabText: {
        marginLeft: dynamicSize(5)
    },
});
