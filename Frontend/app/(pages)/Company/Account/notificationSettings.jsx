import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import dynamicSize from '../../../../components/dynamicSize'
import COLORS from '../../../constants/COLOUR'
import { router } from 'expo-router'

const NotificationSettings = () => {
    const [eventUpdates, setEventUpdates] = useState(false)
    return (
        <View style={styles.mainContainer}>
            <View style={styles.contentContainer}>
                <Text style={styles.headingText}>Notification Settings</Text>
                <Text style={[styles.normalText, styles.paddingTopFive]}>Control how and when you recieve notifications</Text>

                <View style={styles.emailContainer}>
                    <Text style={[styles.headingText, styles.paddingTopTen]}>Email Notification</Text>
                    <View style={styles.textSwitchContainer}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Event Updates</Text>
                            <Text style={styles.normalText}>Get notified about changes to event</Text>
                        </View>
                        <Switch
                            thumbColor={eventUpdates ? COLORS.primary : COLORS.lighter_gray}
                            value={eventUpdates} onValueChange={() => setEventUpdates(!eventUpdates)}
                        />
                    </View>
                    <View style={styles.textSwitchContainer}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Booking Confirmation</Text>
                            <Text style={styles.normalText}>Recieve emails for booking confirmation </Text>
                        </View>
                        <Switch
                            thumbColor={eventUpdates ? COLORS.primary : COLORS.lighter_gray}
                            value={eventUpdates} onValueChange={() => setEventUpdates(!eventUpdates)}
                        />
                    </View>
                    <View style={styles.textSwitchContainer}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Marketing emails</Text>
                            <Text style={styles.normalText}>Recieve marketing and promotional emails</Text>
                        </View>
                        <Switch
                            thumbColor={eventUpdates ? COLORS.primary : COLORS.lighter_gray}
                            value={eventUpdates} onValueChange={() => setEventUpdates(!eventUpdates)}
                        />
                    </View>
                </View>

                <View style={styles.paddingTopTen}>
                    <Text style={[styles.headingText, styles.paddingTopTen]}>Push Notification</Text>
                    <View style={styles.textSwitchContainer}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Event Reminders</Text>
                            <Text style={styles.normalText}>Get reminded about upcoming events</Text>
                        </View>
                        <Switch
                            thumbColor={eventUpdates ? COLORS.primary : COLORS.lighter_gray}
                            value={eventUpdates} onValueChange={() => setEventUpdates(!eventUpdates)}
                        />
                    </View>
                    <View style={styles.textSwitchContainer}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>App Updates</Text>
                            <Text style={styles.normalText}>Be notified about new features</Text>
                        </View>
                        <Switch
                            thumbColor={eventUpdates ? COLORS.primary : COLORS.lighter_gray}
                            value={eventUpdates} onValueChange={() => setEventUpdates(!eventUpdates)}
                        />
                    </View>
                </View>
                <View style={[styles.paddingTopTen, { paddingBottom: dynamicSize(10) }]}>
                    <TouchableOpacity onPress={()=>router.navigate({pathname:"(pages)/Company/Account/privacySettings"})} style={styles.btnStyle}>
                        <Text style={styles.btnText}>Update Notifications</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    )
}

export default NotificationSettings

const styles = StyleSheet.create({
    mainContainer: {
        padding: dynamicSize(10),
        backgroundColor: COLORS.white,
        height: "100%"
    },
    contentContainer: {
        borderWidth: 1,
        borderRadius: dynamicSize(5),
        borderColor: COLORS.gray,
        padding: dynamicSize(10)
    },
    headingText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    normalText: {
        fontSize: dynamicSize(12)
    },
    paddingTopTen: {
        paddingTop: dynamicSize(10)
    },
    paddingTopFive: {
        paddingTop: dynamicSize(5)
    },
    subHeadingText: {
        fontSize: dynamicSize(14),
        fontWeight: "bold"
    },
    emailContainer: {
        paddingBottom: dynamicSize(5),
        borderBottomWidth: 1,
        borderColor: COLORS.gray
    },
    textSwitchContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    width80: {
        width: "80%"
    },
    btnStyle: {
        backgroundColor: COLORS.primary,
        borderRadius: dynamicSize(5),
        paddingVertical: dynamicSize(10)
    },
    btnText: {
        textAlign: "center",
        color: COLORS.white,
        fontWeight: "bold"
    },


})