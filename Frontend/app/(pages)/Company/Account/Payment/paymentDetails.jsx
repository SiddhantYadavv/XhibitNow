import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import COLORS from '../../../../constants/COLOUR'
import dynamicSize from '../../../../../components/dynamicSize'
import PaymentMethod from "./paymentMethod"
import PaymentHistory from "./paymentHistory"

const PaymentDetails = () => {

     const [selectedTab, setSelectedTab] = useState( "Payment Methods");
    
        const tabsData = [
            "Payment Methods",
            "Payment History"
        ]
     
  return (
    <View style={styles.mainContainer}>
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
                {selectedTab==="Payment Methods" ? <PaymentMethod/>:<PaymentHistory/> }
    </View>
  )
}

export default PaymentDetails

const styles = StyleSheet.create({
    mainContainer:{
        backgroundColor:COLORS.white,
        height:"100%",
        padding:dynamicSize(10)
    },
    tabsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.lighter_gray,
        marginTop: dynamicSize(10),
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
    },
})