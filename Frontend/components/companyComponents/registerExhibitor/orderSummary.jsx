import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import dynamicSize from '../../dynamicSize'
import COLORS from '../../../app/constants/COLOUR'
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Feather from '@expo/vector-icons/Feather';

const OrderSummary = () => {
    return (
        <View style={styles.container}>
            <View style={styles.padding}>
                <Text style={styles.title}>Order Summary</Text>
                <Text style={styles.subtitle}>Quick information about this event</Text>
                <View style={styles.borderBottom}>
                    <View style={styles.row}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="ticket-outline" size={dynamicSize(24)} color="black" />
                            <Text style={styles.iconText}>Events</Text>
                        </View>
                        <View>
                            <Text>Annual tech conference</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.iconContainer}>
                            <FontAwesome name="calendar" size={dynamicSize(20)} color="black" />
                            <Text style={styles.iconText}>Date</Text>
                        </View>
                        <View>
                            <Text>03/03/2025</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.iconContainer}>
                            <MaterialCommunityIcons name="clock-outline" size={dynamicSize(20)} color="black" />
                            <Text style={styles.iconText}>Time</Text>
                        </View>
                        <View>
                            <Text>09:00 am</Text>
                        </View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.iconContainer}>
                            <Feather name="users" size={dynamicSize(20)} color="black" />
                            <Text style={styles.iconText}>Quantity</Text>
                        </View>
                        <View>
                            <Text>1</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.priceContainer}>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceText}>Price Per Ticket</Text>
                        <Text style={styles.priceValue}>$ 500</Text>
                    </View>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceText}>SubTotal</Text>
                        <Text style={styles.priceValue}>$ 500</Text>
                    </View>
                </View>

                <View style={styles.totalRow}>
                    <Text style={styles.totalText}>Total</Text>
                    <Text style={styles.totalValue}>$ 500</Text>
                </View>
            </View>
        </View>
    )
}

export default OrderSummary

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderRadius: dynamicSize(5),
        borderColor: COLORS.lighter_gray,
        marginTop: dynamicSize(10)
    },
    padding: {
        paddingHorizontal: dynamicSize(10)
    },
    title: {
        fontSize: dynamicSize(16),
        paddingTop: dynamicSize(10),
        fontWeight: "bold"
    },
    subtitle: {
        fontSize: dynamicSize(14),
        color: COLORS.dark_gray,
        paddingVertical: dynamicSize(5)
    },
    borderBottom: {
        paddingBottom: dynamicSize(10),
        borderBottomWidth: 1,
        borderColor: COLORS.lighter_gray
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: dynamicSize(5)
    },
    iconContainer: {
        flexDirection: "row",
        alignItems: "center"
    },
    iconText: {
        paddingLeft: dynamicSize(10)
    },
    priceContainer: {
        paddingVertical: dynamicSize(10),
        borderBottomWidth: 1,
        borderColor: COLORS.lighter_gray
    },
    priceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: dynamicSize(10)
    },
    priceText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold",
        color: COLORS.light_gray
    },
    priceValue: {
        fontSize: dynamicSize(16),
        color: COLORS.light_gray
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: dynamicSize(10)
    },
    totalText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    totalValue: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    }
});
