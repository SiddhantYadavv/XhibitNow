import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import dynamicSize from '../../../../components/dynamicSize'
import COLORS from '../../../constants/COLOUR'
import { router } from 'expo-router'
import { Dropdown } from 'react-native-element-dropdown'

const PrivacySettings = () => {
    const [eventUpdates, setEventUpdates] = useState(false)
    const [view,setView]=useState("")

    const viewData = [
        { label: 'Contacts', value: 'Contacts' },
        { label: 'Everyone', value: 'Everyone' },
    ]

    return (
        <View style={styles.mainContainer}>
            <View style={styles.contentContainer}>
                <Text style={styles.headingText}>Privacy Settings</Text>
                <Text style={[styles.normalText, styles.paddingTopFive]}>Manage your privacy and security preferences</Text>

                <View style={styles.emailContainer}>
                    <Text style={[styles.headingText, styles.paddingTopTen]}>Security</Text>
                    <View style={[styles.textSwitchContainer, styles.paddingTopFive]}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Two-factor authentication</Text>
                            <Text style={styles.normalText}>Add an extra layer of security</Text>
                        </View>
                        <TouchableOpacity style={styles.smallBtn}>
                            <Text style={styles.smallBtnText}>
                                Setup
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <View style={[styles.textSwitchContainer, styles.paddingTopFive]}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Active sessions</Text>
                            <Text style={styles.normalText}>Manage devices that are logged in </Text>
                        </View>
                        <TouchableOpacity style={styles.smallBtn}>
                            <Text style={styles.smallBtnText}>
                                View
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.paddingTopTen}>
                    <Text style={[styles.headingText, styles.paddingTopTen]}>Data & Privacy</Text>
                    <View style={styles.textSwitchContainer}>
                        <View style={styles.width80}>
                            <Text style={styles.subHeadingText}>Data Collection</Text>
                            <Text style={styles.normalText}>Allow us to collect user data to improve the service</Text>
                        </View>
                        <Switch
                            thumbColor={eventUpdates ? COLORS.primary : COLORS.lighter_gray}
                            value={eventUpdates} onValueChange={() => setEventUpdates(!eventUpdates)}
                        />
                    </View>
                    <View style={[styles.textSwitchContainer]}>
                        <View style={{width:"65%"}}>
                            <Text style={styles.subHeadingText}>Profile Visiblity</Text>
                            <Text style={styles.normalText}>Control who can see your profile</Text>
                        </View>
                        <View style={{position:"absolute",right:dynamicSize(10),top:dynamicSize(5)}}>
                        <Dropdown
                            style={styles.input}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            itemTextStyle={styles.placeholderStyle}
                            iconStyle={styles.iconStyle}
                            data={viewData}
                            maxHeight={200}
                            dropdownPosition='bottom'
                            labelField="label"
                            valueField="value"
                            placeholder={!view ? "Choose" : view}
                            // searchPlaceholder="Search hours..."
                            value={view}
                            onChange={item => {
                                setView(item.value);
                            }}
                        />
                    </View>
                    </View>
                </View>
                <View style={[styles.paddingTopTen]}>
                    <TouchableOpacity style={styles.accountDeleteBtn}>
                        <Text style={styles.accountDeleteText}>Request account deletion</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.paddingTopTen, { paddingBottom: dynamicSize(10) }]}>
                    <TouchableOpacity style={styles.btnStyle}>
                        <Text style={styles.btnText}>Save Privacy Settings</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    )
}

export default PrivacySettings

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

    accountDeleteText: {
        textAlign: "center",
        color: COLORS.red,
        fontWeight: "bold"
    },
    accountDeleteBtn: {
        borderRadius: dynamicSize(5),
        paddingVertical: dynamicSize(10),
        borderWidth: 1,
        borderColor: COLORS.red
    },
    smallBtn: {
        width: dynamicSize(50),
        borderColor: COLORS.gray,
        borderWidth: 1,
        padding: dynamicSize(3),
        borderRadius: dynamicSize(5)
    },
    smallBtnText: {
        color: COLORS.dark_gray,
        fontSize: dynamicSize(14),
        textAlign: "center"
    },
    input: {
        // height: dynamicSize(40),
        // width: "30%",
        borderColor: COLORS.gray,
        borderWidth: dynamicSize(1),
        borderRadius: dynamicSize(8),
        marginBottom: dynamicSize(15),
        paddingHorizontal: dynamicSize(15),
        fontSize: dynamicSize(12),
        paddingVertical:dynamicSize(5)
      },
      placeholderStyle: {
        fontSize: dynamicSize(12),
      },
      selectedTextStyle: {
        fontSize: dynamicSize(12),
      },
      inputSearchStyle: {
        height: dynamicSize(40),
        fontSize: dynamicSize(12),
      },
      iconStyle: {
        width: dynamicSize(20),
        height: dynamicSize(20),
      }


})