import { Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import COLORS from '../../../constants/COLOUR'
import dynamicSize from '../../../../components/dynamicSize'
import { List } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { router } from 'expo-router';

const SupportComponent = ({ heading, content, btnText }) => {
    const handlePress = () => {
        if (heading === "Chat Support") {
            router.navigate('(pages)/Company/Account/HelpAndSupport/Chat');  // Navigate to the Chat screen (update this to your actual route name)
        } else {
            // Add other conditions or default navigation here if needed
            const openEmailApp = () => {
                const email = 'example@gmail.com';
                const subject = 'Email support';
                const url = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
            
                Linking.openURL(url).catch((err) =>
                  Alert.alert('Error', 'Could not open the email app.')
                );
              };
              openEmailApp()
        }
    };
    return (
        <View style={styles.supportComponentContainer}>
            <Text style={styles.headingText}>{heading}</Text>
            <Text style={styles.contentText}>{content}</Text>
            <TouchableOpacity onPress={()=>handlePress()} style={styles.supportComponentBtn}>
                <Text style={styles.supportComponentBtnText}>{btnText}</Text>
            </TouchableOpacity>
        </View>
    )
}

const AccordionComponent = () => {
    // const [expanded, setExpanded] = useState(true);

    // const handlePress = () => setExpanded(!expanded);

    const accordionData = [
        { 
            title: "How do I create an event?", 
            answer: "Creating an event is simple and only takes a few steps. First, log in to your account and navigate to the 'Create Event' page from the dashboard. Fill in the required information such as the event name, date, time, location, and a detailed description. You can also upload images, set ticket pricing, and customize your event settings. Once everything looks good, click 'Publish' to make your event live. You’ll be able to share the event link and start accepting registrations or ticket sales immediately."
        },
        { 
            title: "How do I manage my bookings?", 
            answer: "To manage your bookings, go to the 'My Events' section in your dashboard. From there, select the event you're interested in. You’ll see a list of all attendees and their booking details. You can manually update attendee information, resend confirmation emails, export booking lists, or cancel registrations if necessary. You’ll also be able to monitor ticket sales, track attendance, and communicate directly with your guests through built-in messaging features."
        },
        { 
            title: "What payment methods are accepted?", 
            answer: "We support a wide range of secure payment methods to make transactions easy for both organizers and attendees. These include major credit and debit cards (Visa, Mastercard, American Express), as well as digital wallets like PayPal, Apple Pay, and Google Pay. For certain regions, local payment options may also be available. All transactions are processed through trusted payment gateways that comply with the highest security standards, ensuring your data stays safe."
        }
    ];
    

    return (
        <List.Section>

            {accordionData.map((item, index) => {
                return (
                    <List.Accordion
                        key={index}
                        title={item.title}
                        titleStyle={{ fontSize: dynamicSize(14),color:"black" }}
                        style={styles.accordionContainer}
                        rippleColor={COLORS.primaryLight}
                    >
                        <Text style={styles.accordionText}>{item.answer}</Text>
                    </List.Accordion>
                )
            })}



        </List.Section>
    );
};

const HelpAndSupport = () => {
    const [selectedTab, setSelectedTab] = useState("Chat Support");

    const tabsData = [
        "Chat Support",
        "Email Support"
    ]
    return (
        <View style={styles.mainContainer}>
            <ScrollView overScrollMode='never'>
                <Text style={styles.heading}>Help & Support</Text>
                <View style={styles.tabsContainer}>
                    {tabsData.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setSelectedTab(item)}
                                style={[styles.tabItem, { backgroundColor: selectedTab === item ? COLORS.white : COLORS.lighter_gray }]}
                            >
                                <Text style={[styles.tabText, { color: selectedTab === item ? COLORS.black : COLORS.dark_gray, fontWeight: selectedTab === item ? "bold" : "500" }]}>{item}</Text>
                            </TouchableOpacity>
                        )
                    })}
                </View>
                <SupportComponent
                    heading={selectedTab === "Chat Support" ? "Chat Support" : "Email Support"}
                    content={selectedTab === "Chat Support" ? "Get instant help from our support team. We’re available 24/7 to assist you." : "Send us an email and we’ll get back to you within 24 hours."}
                    btnText={selectedTab === "Chat Support" ? "Start Chat" : "Send Email"}
                />
                <AccordionComponent />
            </ScrollView>
        </View>
    )
}

export default HelpAndSupport

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: COLORS.white,
        height: "100%",
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(20),
        paddingBottom: 100
    },
    heading: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    tabsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        marginTop: dynamicSize(30),
        paddingVertical: dynamicSize(10),
        borderRadius: dynamicSize(5),
        justifyContent: "space-evenly",
        // marginHorizontal: dynamicSize(10)    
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
    supportComponentContainer: {
        padding: dynamicSize(10),
        borderWidth: 1,
        borderRadius: dynamicSize(5),
        marginVertical: dynamicSize(30),
        borderColor: COLORS.gray
    },
    headingText: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    contentText: {
        fontSize: dynamicSize(14),
        paddingTop: dynamicSize(10),
        color: COLORS.dark_gray
    },
    supportComponentBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: dynamicSize(5),
        paddingVertical: dynamicSize(10),
        marginVertical: dynamicSize(10)
    },
    supportComponentBtnText: {
        color: COLORS.white,
        textAlign: "center",
        fontWeight: "bold"
    },
    accordionContainer: {
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderColor: COLORS.gray
    },
    accordionText: {
        padding: dynamicSize(10),
        fontSize: dynamicSize(12)
    }
})