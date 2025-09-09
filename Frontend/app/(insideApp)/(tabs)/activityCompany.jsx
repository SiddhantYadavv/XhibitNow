import { StyleSheet, Text, View, Dimensions, TouchableOpacity } from 'react-native'
import { useState } from 'react'
import COLORS from '../../constants/COLOUR'
import dynamicSize from '../../../components/dynamicSize'
import SpaceActivityComponent from '../../../components/companyComponents/Activity/spaceActivityComponent'
import EventActivityComponent from '../../../components/companyComponents/Activity/eventActivityComponent'
import ExhibitorActivityComponent from '../../../components/companyComponents/Activity/exhibitorActivityComponent'
import PaymentHistory from './PaymentHistory'

const height = Dimensions.get("window").height

const ActivityCompany = () => {

    const [selectedTab, setSelectedTab] = useState("Space");

    const tabsData = [
        "Space",
        "Events",
        "Exhibitors",
        "Attendees"
    ]


    return (
        <View style={{ height: height, paddingHorizontal: 10 }}>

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
            <View style={{marginBottom:200}}>
                {
                    selectedTab === "Space" ? <SpaceActivityComponent /> :
                        selectedTab === "Events" ? <EventActivityComponent /> :
                            selectedTab === "Exhibitors" ? <ExhibitorActivityComponent /> :
                                <PaymentHistory />
                }
            </View>

        </View>
    )
}

export default ActivityCompany

const styles = StyleSheet.create({
    tabsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        marginVertical: dynamicSize(10),
        paddingVertical: dynamicSize(10),
        borderRadius: dynamicSize(5),
        justifyContent: "space-evenly",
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
    }
})