import { ActivityIndicator, FlatList, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import COLORS from '../../constants/COLOUR'
import dynamicSize from '../../../components/dynamicSize'
import { Searchbar } from 'react-native-paper';
import AntDesign from '@expo/vector-icons/AntDesign';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

const renderEvent = ({ item }) => {
    return (
        <View style={styles.eventDetailContainer}>
            <View style={styles.eventHeader}>
                <TouchableOpacity style={styles.upcomingButton}>
                    <Text style={styles.upcomingButtonText}>{item.type}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.priceButton}>
                    <Text style={styles.priceButtonText}>{item.status === "Free" ? "Free" : "$ " + item.price}</Text>
                </TouchableOpacity>
            </View>

            <View>
                <Text style={styles.eventName}>{item.name}</Text>
                <Text style={styles.eventDescription}>{item.description}</Text>
                <View style={styles.eventDetails}>
                    <AntDesign style={styles.iconSpacing} name="calendar" size={dynamicSize(20)} color="black" />
                    <Text style={styles.eventDetailText}>{item.date}</Text>
                </View>
                <View style={styles.eventDetails}>
                    <SimpleLineIcons style={styles.iconSpacing} name="location-pin" size={dynamicSize(20)} color="black" />
                    <View style={{ width: "90%" }}>
                        <Text style={styles.eventDetailText}>{item.address}</Text>
                    </View>
                </View>
                <View style={styles.eventDetails}>
                    <AntDesign style={styles.iconSpacing} name="clockcircleo" size={dynamicSize(20)} color="black" />
                    <Text style={styles.eventDetailText}>{item.time}</Text>
                </View>
                <View style={styles.eventDetails}>
                    <Ionicons style={styles.iconSpacing} name="people-outline" size={dynamicSize(20)} color="black" />
                    <Text style={styles.eventDetailText}>{item.attendees} attendees</Text>
                </View>
                <View style={styles.eventTags}>
                    {
                        item.category.map((val, index) => {
                            return (
                                <View key={index} style={styles.eventTag}>
                                    <Text style={styles.eventTagText}>{val}</Text>
                                </View>
                            )
                        })
                    }
                </View>
            </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={() => router.navigate({ pathname: "(pages)/Company/viewEventsDetails", params: item })} style={styles.viewDetailsButton}>
                    <Text style={styles.viewDetailsButtonText}>View Details</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const HeaderComponent = ({ selectedTab, setSelectedTab, searchQuery, setSearchQuery }) => {

    const tabsData = [
        "All Events",
        "Upcoming",
        "Previous"
    ]

    return (
        <View>
            <Text style={styles.eventsText}>Events</Text>
            <Text style={styles.eventsSubText}>Manage your events and bookings</Text>
            <Searchbar
                placeholder="Search Events..."
                onChangeText={setSearchQuery}
                value={searchQuery}
                inputStyle={{ fontSize: dynamicSize(14) }}
                style={{ marginVertical: dynamicSize(5), borderRadius: 0, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.gray }}
            />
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
        </View>
    )
}

const ViewEvents = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTab, setSelectedTab] = useState("All Events");
    const [displayedEvents, setDisplayedEvents] = useState([]);
    const [page, setPage] = useState(1);
    const perPage = 5;
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        const filtered = getFilteredEvents();
        const firstPage = filtered.slice(0, perPage);
        setDisplayedEvents(firstPage);
        // setPage(2);
        setHasMore(filtered.length > perPage); // Reset based on new filtered data
    }, [selectedTab, searchQuery]);

    const events = [
        {
            type: 'Upcoming',
            status: 'Free',
            name: 'Tech Innovators Conference',
            description: 'A conference bringing together tech leaders to innovate.',
            mainDescription: 'The Tech Innovators Conference is a prestigious event that gathers top leaders, entrepreneurs, and experts from the technology sector to discuss emerging trends, share innovative ideas, and collaborate on the future of technology. Attendees will have the opportunity to network and learn from industry pioneers.',
            date: '2025-05-15',
            time: '10:00 AM',
            address: 'Cyber Hub, Gurgaon, Haryana, Delhi NCR, India',
            attendees: 250,
            category: ['Conference', 'Tech'],
            facilities: ['Free Wi-Fi', 'Food and Beverage Stands', 'On-site Parking', 'Charging Stations', 'Networking Lounges'],
            latitude: 28.4595,
            longitude: 77.0266
        },
        {
            type: 'Upcoming',
            status: 'Paid',
            name: 'AI & Machine Learning Summit',
            description: 'An in-depth summit about the future of AI and ML.',
            mainDescription: 'The AI & Machine Learning Summit is a comprehensive event designed for industry professionals and enthusiasts interested in the rapidly evolving world of AI. It features a series of expert talks, panels, and hands-on workshops that delve deep into AI trends, machine learning algorithms, and practical applications in various industries.',
            date: '2025-06-02',
            time: '9:00 AM',
            address: 'India Habitat Centre, Lodhi Road, New Delhi, India',
            attendees: 500,
            price: 99.99,
            category: ['Conference', 'Tech', 'AI'],
            facilities: ['Free Wi-Fi', 'Food and Beverage Stands', 'On-site Parking', 'Translation Services', 'Event Merchandise Shop'],
            latitude: 28.5836,
            longitude: 77.2346
        },
        {
            type: 'Past',
            status: 'Free',
            name: 'Startup Bootcamp',
            description: 'A workshop for aspiring entrepreneurs to build startups.',
            mainDescription: 'The Startup Bootcamp was an intensive workshop designed to help aspiring entrepreneurs turn their startup ideas into viable businesses. Participants received guidance on business development, pitching to investors, and scaling their ventures. With expert mentorship and practical sessions, attendees gained valuable insights into the startup ecosystem.',
            date: '2024-11-20',
            time: '2:00 PM',
            address: 'The Startup Hub, Sector 44, Gurgaon, Haryana, Delhi NCR, India',
            attendees: 120,
            category: ['Workshop', 'Startup'],
            facilities: ['Free Wi-Fi', 'Coffee Stations', 'Mentorship Areas', 'Workshops and Training Rooms', 'On-site Restrooms'],
            latitude: 28.4661,
            longitude: 77.0330
        },
        {
            type: 'Past',
            status: 'Paid',
            name: 'Web Design & Development Course',
            description: 'A course teaching the basics of web design and development.',
            mainDescription: 'The Web Design & Development Course offered a comprehensive introduction to the world of web design and coding. Participants learned how to build user-friendly websites from the ground up, covering design principles, HTML, CSS, and JavaScript. By the end of the course, students gained practical skills to create their own functional websites.',
            date: '2024-12-05',
            time: '5:00 PM',
            address: 'Noida Electronic City, Noida, Uttar Pradesh, Delhi NCR, India',
            attendees: 80,
            price: 49.99,
            category: ['Course', 'Web Design'],
            facilities: ['Classroom Seating', 'Free Wi-Fi', 'Projector and AV Equipment', 'On-site Cafeteria', 'Course Materials Provided'],
            latitude: 28.5383,
            longitude: 77.3571
        },
        {
            type: 'Upcoming',
            status: 'Paid',
            name: 'Blockchain and Crypto Expo',
            description: 'Exploring blockchain technologies and their impact on finance.',
            mainDescription: 'The Blockchain and Crypto Expo brings together top minds from the cryptocurrency and blockchain industries to explore the latest developments and opportunities in decentralized technologies. Attendees will learn how blockchain is transforming finance, supply chains, healthcare, and more, while gaining hands-on experience with the latest crypto technologies and platforms.',
            date: '2025-07-10',
            time: '8:00 AM',
            address: 'The Leela Ambience Convention Hotel, Shahdara, Delhi NCR, India',
            attendees: 300,
            price: 149.99,
            category: ['Expo', 'Blockchain', 'Crypto'],
            facilities: ['Free Wi-Fi', 'Food Trucks', 'On-site Parking', 'Crypto ATMs', 'Exhibition Stands'],
            latitude: 28.6713,
            longitude: 77.3035
        },
        {
            type: 'Upcoming',
            status: 'Free',
            name: 'Design Thinking Workshop',
            description: 'Learn creative problem-solving techniques in design.',
            mainDescription: 'The Design Thinking Workshop offers participants the chance to explore creative problem-solving techniques that are essential for designing innovative products and services. Through hands-on exercises, attendees will gain a deep understanding of the five stages of design thinking—empathize, define, ideate, prototype, and test—while learning how to apply these methods to real-world challenges.',
            date: '2025-04-20',
            time: '11:00 AM',
            address: 'DLF Cyber City, Phase 3, Gurgaon, Haryana, Delhi NCR, India',
            attendees: 40,
            price: 300,
            category: ['Workshop', 'Design'],
            facilities: ['Interactive Whiteboards', 'Free Wi-Fi', 'Workshop Materials Provided', 'Refreshments Available', 'Comfortable Seating'],
            latitude: 28.4551,
            longitude: 77.0310
        },
        {
            type: 'Upcoming',
            status: 'Paid',
            name: 'Digital Marketing Bootcamp',
            description: 'A bootcamp focused on digital marketing techniques and tools.',
            mainDescription: 'The Digital Marketing Bootcamp provides a deep dive into the world of digital marketing. Participants will learn how to use various platforms, such as Google Ads, social media, SEO, and email marketing, to drive business growth. The bootcamp offers hands-on experience and valuable tools to help individuals and businesses thrive in the digital age.',
            date: '2025-05-01',
            time: '9:00 AM',
            address: 'Tata Consultancy Services (TCS), Sector 62, Noida, Delhi NCR, India',
            attendees: 150,
            price: 199.99,
            category: ['Bootcamp', 'Digital Marketing'],
            facilities: ['Free Wi-Fi', 'Lunch Provided', 'On-site Parking', 'Mentorship Sessions'],
            latitude: 28.5436,
            longitude: 77.3763
        },
        {
            type: 'Upcoming',
            status: 'Free',
            name: 'IoT (Internet of Things) Workshop',
            description: 'A workshop on the latest trends and innovations in IoT.',
            mainDescription: 'This workshop covers the basics of the Internet of Things (IoT), showcasing how this technology is reshaping industries such as manufacturing, healthcare, and smart cities. Participants will learn about IoT hardware, software, and network infrastructure while gaining hands-on experience with IoT devices.',
            date: '2025-04-30',
            time: '10:00 AM',
            address: 'NIIT University, Neemrana, Rajasthan, Delhi NCR, India',
            attendees: 100,
            price: 299.99,
            category: ['Workshop', 'IoT'],
            facilities: ['Free Wi-Fi', 'Hands-on Equipment', 'Networking Sessions', 'Lunch Provided'],
            latitude: 28.0201,
            longitude: 76.3344
        },
        {
            type: 'Upcoming',
            status: 'Free',
            name: 'Mobile App Development Bootcamp',
            description: 'Learn how to develop mobile apps for Android and iOS.',
            mainDescription: 'This bootcamp is designed for developers who want to learn how to create powerful mobile applications for Android and iOS. It covers key development tools, app architecture, UI/UX design principles, and programming languages like Java, Kotlin, Swift, and React Native.',
            date: '2025-06-10',
            time: '9:00 AM',
            address: 'Institute of Technology, Faridabad, Haryana, Delhi NCR, India',
            attendees: 200,
            price: 200,
            category: ['Bootcamp', 'App Development'],
            facilities: ['Free Wi-Fi', 'Hands-on Training', 'Mentorship Sessions', 'Lunch Provided'],
            latitude: 28.3191,
            longitude: 77.3140
        }
    ];

    const loadMoreEvents = () => {
        if (loading || !hasMore) return;

        const filtered = getFilteredEvents();
        const start = (page - 1) * perPage;
        const nextEvents = filtered.slice(start, start + perPage);

        if (nextEvents.length === 0) {
            setHasMore(false);
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setDisplayedEvents(prev => [...prev, ...nextEvents]);
            setPage(prev => prev + 1);
            setLoading(false);
            if ((start + perPage) >= filtered.length) {
                setHasMore(false); // Reached end of list
            }
        }, 500);
    };

    const getFilteredEvents = () => {
        return events.filter(event => {
            if (selectedTab === "Upcoming" && event.type !== 'Upcoming') return false;
            if (selectedTab === "Previous" && event.type !== 'Past') return false;
            if (searchQuery && !event.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
            return true;
        });
    };
   
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar backgroundColor={COLORS.white} hidden={false} />
            <View style={styles.mainDiv}>
                <FlatList
                    ListHeaderComponent={
                        <HeaderComponent
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            selectedTab={selectedTab}
                            setSelectedTab={setSelectedTab}
                        />
                    }
                    data={displayedEvents}
                    renderItem={renderEvent}
                    keyExtractor={(_, index) => index.toString()}
                    showsVerticalScrollIndicator={false}
                    onEndReached={loadMoreEvents}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={
                        loading && hasMore ? (
                            <ActivityIndicator size="large" color={COLORS.primary} />
                        ) : null
                    } ListEmptyComponent={
                        !loading && (
                            <View style={{ padding: dynamicSize(20), alignItems: 'center' }}>
                                <Text style={{ fontSize: dynamicSize(14), color: COLORS.dark_gray }}>
                                    No events found.
                                </Text>
                            </View>
                        )
                    }
                />
            </View>
        </SafeAreaView>
    );
};



export default ViewEvents

const styles = StyleSheet.create({
    mainDiv: {
        marginBottom: dynamicSize(50),
        padding: dynamicSize(10),
        backgroundColor: COLORS.white
    },
    eventsText: {
        fontSize: dynamicSize(20),
        fontWeight: "500"
    },
    eventsSubText: {
        fontSize: dynamicSize(14),
        paddingTop: dynamicSize(5)
    },
    container: {
        flex: 1,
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
    eventDetailContainer: {
        marginBottom: dynamicSize(15),
        padding: dynamicSize(10),
        backgroundColor: COLORS.lighter_gray,
        borderRadius: dynamicSize(5)
    },
    eventHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: dynamicSize(10)
    },
    upcomingButton: {
        borderRadius: dynamicSize(50),
        borderWidth: 1,
        borderColor: COLORS.gray,
        paddingHorizontal: dynamicSize(15),
        paddingVertical: dynamicSize(5),
        backgroundColor: COLORS.white,

    },
    upcomingButtonText: {
        color: COLORS.dark_gray,
        fontSize: dynamicSize(12)
    },
    priceButton: {
        backgroundColor: COLORS.primary,
        borderRadius: dynamicSize(50),
        paddingHorizontal: dynamicSize(15),
        paddingVertical: dynamicSize(5)
    },
    priceButtonText: {
        color: COLORS.white,
        fontSize: dynamicSize(12)
    },
    eventName: {
        fontSize: dynamicSize(16),
        fontWeight: "bold",
        paddingTop: dynamicSize(20)
    },
    eventDescription: {
        fontSize: dynamicSize(12),
        paddingTop: dynamicSize(10)
    },
    eventDetails: {
        flexDirection: "row",
        paddingTop: dynamicSize(10),
        alignItems: "center",
    },
    iconSpacing: {
        paddingHorizontal: dynamicSize(5)
    },
    eventDetailText: {
        fontSize: dynamicSize(12)
    },
    eventTags: {
        flexDirection: "row",
        paddingTop: dynamicSize(10)
    },
    eventTag: {
        borderRadius: dynamicSize(50),
        borderWidth: 1,
        borderColor: COLORS.gray,
        paddingHorizontal: dynamicSize(15),
        paddingVertical: dynamicSize(5),
        backgroundColor: COLORS.white,

    },
    eventTagText: {
        color: COLORS.dark_gray,
        fontSize: dynamicSize(12)
    },
    viewDetailsButton: {
        backgroundColor: COLORS.primary,
        width: "100%",
        paddingVertical: dynamicSize(10),
        borderRadius: dynamicSize(5)
    },
    viewDetailsButtonText: {
        color: COLORS.white,
        textAlign: "center",
        fontWeight: "bold"
    }, buttonContainer: {
        flexDirection: "row",
        justifyContent: "center",
        paddingVertical: dynamicSize(10)
    },
})