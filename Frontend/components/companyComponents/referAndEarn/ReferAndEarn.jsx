import { StyleSheet, Text, TouchableOpacity, View, Share } from 'react-native'
import React, { useState } from 'react'
import COLORS from '../../../app/constants/COLOUR'
import dynamicSize from '../../dynamicSize'

const ReferAndEarn = () => {
    const referCode="PSY6172S"

    const handleShare = async () => {
        try {
            await Share.share({
                message: `exp://192.168.29.96:8081/--/signup?referralCode=${referCode}`,
            })
        } catch (error) {
            console.error(error)
        }
    }
    // Conference://Company/Account/Payment/paymentDetails --android
    return (
        <View style={styles.mainContainer}>

            <Text style={styles.headingText}>Refer And Earn</Text>
            <View style={styles.codeContainer}>
                <Text style={styles.codeHeading}>Referal Code</Text>
                <Text style={styles.referralCode}>{referCode}</Text>
            </View>
            <TouchableOpacity style={styles.shareBtn} onPress={() => handleShare()}>
                <Text style={styles.shareBtnText}>Share</Text>
            </TouchableOpacity>
        </View>
    )
}

export default ReferAndEarn

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: COLORS.white,
        // height: "100%",
        paddingVertical:dynamicSize(20),
        // justifyContent:"center",
        alignItems: "center"
    },
    headingText: {
        fontSize: dynamicSize(20),
        fontWeight: "bold",
        // marginTop: dynamicSize(100),
    },
    codeContainer:{
        borderWidth:1,
        borderStyle:"dashed",
        padding:dynamicSize(20),
        width:"70%",
        alignItems:"center",
        marginVertical:dynamicSize(20),
        borderRadius:dynamicSize(10)
    },
    codeHeading:{
        fontSize:dynamicSize(16),
        fontWeight:"bold"
    },
    referralCode:{
        fontSize:dynamicSize(20),
        fontWeight:"bold"
    },
    shareBtn:{
        backgroundColor:COLORS.primary,
        width:"70%",
        alignItems:"center",
        padding:dynamicSize(10),
        borderRadius:dynamicSize(10)
    },
    shareBtnText:{
        fontSize:dynamicSize(16),
        fontWeight:"bold",
        color:COLORS.white
    }

})