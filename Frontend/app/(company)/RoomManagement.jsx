import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaView } from 'react-native-safe-area-context'
import COLORS from '../constants/COLOUR'
import BouncyCheckbox from "react-native-bouncy-checkbox";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const RoomManagement = () => {
    const imageArray = [
        'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        'https://images.pexels.com/photos/1181745/pexels-photo-1181745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    ]
    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 40}
        >
            <ScrollView overScrollMode='never' contentContainerStyle={{paddingBottom:20}}>
                <SafeAreaView style={styles.container}>
                    <StatusBar backgroundColor={COLORS.white} hidden={false} />
                    <View style={styles.roomPictureContainer}>
                        <Text style={styles.roomPictureText}>Room Picture</Text>
                        <ScrollView overScrollMode='never' horizontal showsHorizontalScrollIndicator={false} style={styles.roomPictureScroll}>
                            <TouchableOpacity style={styles.addImageDiv}><Text style={styles.addImageText}>+</Text></TouchableOpacity>
                            {imageArray.map((item, index) => (
                                <View key={index} >
                                    <View style={styles.roomPictureImageContainer}>
                                        <Image style={styles.roomPictureImage} source={{ uri: item }} />
                                    </View>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                    <View style={styles.roomDetailsContainer}>
                        <Text style={styles.roomPictureText}>Room Details</Text>
                        <View style={styles.formRow}>
                            <View style={styles.halfWidth}>
                                <Text style={styles.formText}>Room Name</Text>
                                <TextInput style={styles.formInput} />
                            </View>
                            <View style={styles.halfWidth}>
                                <Text style={styles.formText}>Room Code</Text>
                                <TextInput style={styles.formInput} />
                            </View>
                        </View>
                        <View style={styles.formRow}>
                            <View style={styles.halfWidth}>
                                <Text style={styles.formText}>Room Type</Text>
                                <TextInput style={styles.formInput} />
                            </View>
                            <View style={styles.halfWidth}>
                                <Text style={styles.formText}>Room Availiblity</Text>
                                <TextInput style={styles.formInput} />
                            </View>
                        </View>
                        <View style={styles.formRow}>
                            <View style={styles.halfWidth}>
                                <Text style={styles.formText}>Room Capacity</Text>
                                <TextInput style={styles.formInput} />
                            </View>
                            <View style={styles.halfWidth}>
                                <Text style={styles.formText}>Room Price</Text>
                                <TextInput style={styles.formInput} />
                            </View>
                        </View>
                        <View style={styles.fullWidth}>
                            <Text style={styles.formText}>Room Description</Text>
                            <TextInput numberOfLines={7} multiline style={[styles.formInput, styles.descriptionField]} />
                        </View>
                    </View>
                    <View style={styles.roomDetailsContainer}>
                        <Text style={styles.roomPictureText}>Room Amenities</Text>
                        <View style={[styles.formRow, { width: "100%"}]}>
                            <View style={[{flexDirection:"row",alignItems:"center"},styles.halfWidth]}>
                                <BouncyCheckbox
                                    size={20}
                                    fillColor={COLORS.primary}
                                    unFillColor="#FFFFFF"
                                    text="User"
                                    // onPress={() => handlePress('User')}
                                    // isChecked={userType === 'User'}
                                    disableText={true}
                                />
                                <FontAwesome5 name="wifi" size={18} style={{marginHorizontal:10}} color="black" />
                                <Text style={{ marginLeft: 2 }}>Wifi</Text>
                            </View>
                            <View style={[{flexDirection:"row",alignItems:"center"},styles.halfWidth]}>
                            <BouncyCheckbox
                                    size={20}
                                    fillColor={COLORS.primary}
                                    unFillColor="#FFFFFF"
                                    text="User"
                                    // onPress={() => handlePress('User')}
                                    // isChecked={userType === 'User'}
                                    disableText={true}
                                />
                                <MaterialCommunityIcons name="projector" style={{marginHorizontal:10}} size={24} color="black" />
                                <Text style={{ marginLeft: 2 }}>Projector</Text>
                            </View>
                        </View>
                        <View style={[styles.formRow, { width: "100%"}]}>
                            <View style={[{flexDirection:"row",alignItems:"center"},styles.halfWidth]}>
                                <BouncyCheckbox
                                    size={20}
                                    fillColor={COLORS.primary}
                                    unFillColor="#FFFFFF"
                                    text="User"
                                    // onPress={() => handlePress('User')}
                                    // isChecked={userType === 'User'}
                                    disableText={true}
                                />
                                <FontAwesome5 name="tv" size={18} style={{marginHorizontal:10}} color="black" />
                                <Text style={{ marginLeft: 2 }}>Screen</Text>
                            </View>
                            <View style={[{flexDirection:"row",alignItems:"center"},styles.halfWidth]}>
                            <BouncyCheckbox
                                    size={20}
                                    fillColor={COLORS.primary}
                                    unFillColor="#FFFFFF"
                                    text="User"
                                    // onPress={() => handlePress('User')}
                                    // isChecked={userType === 'User'}
                                    disableText={true}
                                />
                                <MaterialCommunityIcons name="projector-screen-outline" style={{marginHorizontal:10}} size={24} color="black" />
                                <Text style={{ marginLeft: 2 }}>Whiteboard</Text>
                            </View>
                        </View>
                        

                    </View>

                    <View style={[styles.roomDetailsContainer,{alignItems:"center"}]}>
                        <TouchableOpacity style={{paddingHorizontal:10,paddingVertical:10,backgroundColor:COLORS.primary,width:"90%"}}>
                            <Text style={{color:COLORS.white,textAlign:"center"}}>Save</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{paddingHorizontal:10,paddingVertical:10,borderWidth:1,borderColor:COLORS.primary,marginTop:10,backgroundColor:COLORS.white,width:"90%"}}>
                            <Text style={{color:COLORS.primary,textAlign:"center"}}>Cancel</Text>
                        </TouchableOpacity>

                    </View>

                </SafeAreaView>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default RoomManagement

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    roomPictureContainer: {
        padding: 5,
        backgroundColor: COLORS.white,
        marginTop: -20,
        paddingVertical: 10
    },
    roomPictureText: {
        fontSize: 16,
        fontWeight: "bold",
        color: COLORS.dark_gray
    },
    roomPictureScroll: {
        flexDirection: "row",
        paddingTop: 5
    },
    addImageDiv: {
        height: 70,
        width: 100,
        borderWidth: 1,
        justifyContent: "center",
        alignItems: "center",
        borderColor: COLORS.medium_gray,
        borderStyle: "dashed",
        borderRadius: 10
    },
    addImageText: {
        fontSize: 30,
        color: COLORS.medium_gray
    },
    roomPictureImageContainer: {
        height: 70,
        width: 100,
        marginLeft: 5,
        borderRadius: 10,
        overflow: "hidden"
    },
    roomPictureImage: {
        height: 70,
        width: 100
    },
    roomDetailsContainer: {
        padding: 5,
        backgroundColor: COLORS.white,
        paddingVertical: 10,
        marginTop: 5
    },
    formRow: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    halfWidth: {
        width: "49%",
        paddingVertical: 5
    },
    formText: {
        fontSize: 12,
        color: COLORS.dark_gray
    },
    formInput: {
        borderWidth: 1,
        borderRadius: 5,
        borderColor: COLORS.gray
    },
    fullWidth: {
        marginTop: 2,
    },
    descriptionField: {
        height: 100
    }
})