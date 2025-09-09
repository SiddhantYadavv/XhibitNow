import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../../constants/COLOUR';
import Entypo from '@expo/vector-icons/Entypo';
import { MultiSelect } from 'react-native-element-dropdown';
import amenitiesData from '../../constants/AmenitiesData';
import DraggableBox from '../../../components/companyComponents/DraggableBox';
import { toast } from 'sonner-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useNavigation } from 'expo-router';
import dynamicSize from '../../../components/dynamicSize';


const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

const BOX_SIZE = 10;
const CONTAINER_WIDTH = 350;
const CONTAINER_HEIGHT = 300;

const SpaceCompany = () => {

    const navigation = useNavigation();
    const [userId, setUserId] = useState(null)

    useEffect(() => {
        const getCandidateId = async () => {
            try {

                const id = await AsyncStorage.getItem('userId');
                setUserId(id)

            } catch (error) {
                showToastFail("")
            }
        }
        getCandidateId()
    }, [])


    const [selectedValue, setSelectedValue] = useState(null);
    const [spaceData, setSpaceData] = useState({
        location: "",
        spaceName: "",
        spaceAmenities: ['Wi-Fi']
    })
    const [boxData, setBoxData] = useState([
        {
            roomName: 'R1',
            size: { length: 0, breadth: 0 },
            price: 0,
            amenities: ['Wi-Fi', 'TV'],
            position: { x: 0, y: 0 }
        }
    ]);

    const addNewBox = () => {
        const nextIndex = boxData.length + 1;
        setBoxData([
            ...boxData,
            {
                roomName: `R${nextIndex}`,
                size: { length: 0, breadth: 0 },
                price: 0,
                amenities: ['Wi-Fi'],
                position: { x: 125, y: 130 },
            },
        ]);
    };

    const deleteLastBox = () => {
        if (boxData.length >= 1) {
            setBoxData(prev => prev.slice(0, prev.length - 1));
        }
        setSelectedValue(null)
    };

    const updateBoxPosition = (index, x, y) => {
        setBoxData(prev =>
            prev.map((box, i) =>
                i === index ? { ...box, position: { x, y } } : box
            )
        );
    };

    const updatesize = (index, length, breadth) => {
        setBoxData(prev =>
            prev.map((box, i) =>
                i === index ? { ...box, size: { length, breadth } } : box
            )
        );
    };

    const updateBoxAmenities = (newAmenities) => {
        setBoxData(prev =>
            prev.map((box, i) =>
                i === selectedValue ? { ...box, amenities: newAmenities } : box
            )
        );
    };

    const updateSpaceAmenities = (newAmenities) => {
        setSpaceData(prev =>
            ({ ...prev, spaceAmenities: newAmenities })
        );
    };

    const totalPrice = boxData.reduce((sum, box) => {
        const price = parseFloat(box.price) || 0;
        return sum + price;
    }, 0);

    const handleBoxDataChange = (field, value) => {
        setBoxData(prev =>
            prev.map((box, i) =>
                i === selectedValue ? { ...box, [field]: value } : box
            )
        );
    };

    const showToastSuccess = (text) => {
        toast.success(text)
    };
    const showToastFail = (text) => {
        toast.error(text)
    };

    const validateInput = () => {
        //validation for space data
        for (const [key, value] of Object.entries(spaceData)) {
            if (Array.isArray(value) && value.length === 0 || !Array.isArray(value) && !value){    
                showToastFail(`${key} is required`)
                return false
            }
        }
         //validation for rooms data
         for (let i = 0; i < boxData.length; i++) {
            if(!boxData[i].roomName){
                showToastFail(`Room name is required`)
                return false
            }
            if(boxData[i].size.length < 1 || boxData[i].size.breadth < 1 ){
                showToastFail(`Length and breadth for room must be a valid value for ${boxData[i].roomName} `)
                return false
            }
            if(!boxData[i].price){
                showToastFail(`Price is required for ${boxData[i].roomName}`)
                return false
            }
             if(!boxData[i].amenities.length>0){
                showToastFail(`Atleast 1 amenity is required in ${boxData[i].roomName}`)
                return false
            }
         }

         return true
    }

    const createRoomFunction = async () => {
        if(!validateInput()) return

        try {
            const content = {
                "createdBy": userId,
                "spaceName": spaceData.spaceName,
                "spaceAmenities": spaceData.spaceAmenities,
                "location": spaceData.location,
                "totalRooms": boxData.length,
                "totalPrice": totalPrice,
                "roomList": boxData
            }
            const response = await axios.post(`${baseUrl}/space/createSpace`, content)
            if (response.status === 200) {
                setSpaceData(() => ({ location: "", spaceName: "", spaceAmenities: ["Wi-Fi"] }))
                setBoxData(() => ([{
                    roomName: 'R1',
                    size: { length: 0, breadth: 0 },
                    price: 0,
                    amenities: ['Wi-Fi', 'TV'],
                    position: { x: 0, y: 0 }
                }]))
                // navigation.navigate("Home")
                showToastSuccess(response?.data?.message)
                setTimeout(() => {
                    router.navigate({ pathname: "(pages)/Company/Activity/activityPage", params: { page: "Space" } })
                }, 1000);
            }
        } catch (error) {
            showToastFail(error?.response?.data?.message || error.message)
        }
    }

    return (
        <ScrollView overScrollMode='never' contentContainerStyle={{ paddingHorizontal: 10 }}>
            <SafeAreaView>
                <StatusBar hidden={false} backgroundColor={COLORS.white} />

                <View style={styles.column}>
                    <Text style={[styles.boldText, styles.width30]} >Location:</Text>
                    <TextInput
                        style={[styles.inputStyle, { marginTop: 5 }]}
                        onChangeText={(text) => setSpaceData(prev => ({ ...prev, location: text }))}
                        placeholder='Enter Location'
                        value={spaceData.location}
                    />
                    <Text style={[styles.boldText, styles.width30, styles.mt_15]} >Space Name:</Text>
                    <TextInput
                        style={[styles.inputStyle, { marginTop: 5 }]}
                        onChangeText={(text) => setSpaceData(prev => ({ ...prev, spaceName: text }))}
                        placeholder='Enter space name'
                        value={spaceData.spaceName}

                    />
                    <View style={styles.amenitiesRow}>
                        <Text style={[styles.boldText, styles.width30]} >Space Amenities:</Text>
                        <View style={{ width: "100%" }}>
                            <MultiSelect
                                style={styles.dropdown}
                                selectedTextStyle={styles.selectedTextStyle}
                                selectedStyle={styles.selectedStyle}
                                activeColor={COLORS.primaryLight}
                                search
                                data={amenitiesData}
                                labelField="label"
                                valueField="value"
                                placeholder="Select item"
                                searchPlaceholder="Search..."
                                value={spaceData.spaceAmenities}
                                onChange={item => updateSpaceAmenities(item)}
                            // dropdownPosition='top'
                            />
                        </View>
                    </View>
                    <View style={styles.priceContainer}>
                        <View style={styles.roomTextContainer}>
                            <Text style={styles.boldText}>Total room :</Text>
                            <TouchableOpacity onPress={() => deleteLastBox()} >
                                <Entypo name="squared-minus" size={26} color={COLORS.primary} />
                            </TouchableOpacity>
                            <Text style={{ marginHorizontal: 5 }}>{boxData.length}</Text>
                            <TouchableOpacity onPress={() => addNewBox()} >
                                <Entypo name="squared-plus" size={26} color={COLORS.primary} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.priceTextContainer}>
                            <Text style={styles.boldText}>Total price: </Text>
                            <Text>₹ {totalPrice}</Text>
                        </View>
                    </View>

                </View>

                <View style={styles.container}>
                    <View style={styles.innerContainer}>
                        {boxData.map((data, index) => (
                            <DraggableBox
                                key={index}
                                data={data}
                                index={index}
                                onPositionChange={updateBoxPosition}
                                setSelectedValue={setSelectedValue}
                                selectedValue={selectedValue}
                                draggable={true}
                            />
                        ))}
                    </View>
                </View>

                {selectedValue !== null && boxData[selectedValue] && (
                    <View style={styles.roomInfoCard}>
                        <View style={styles.roomInfoCardRow}>
                            <Text style={[styles.boldText, styles.width30]}>Room Name:</Text>
                            <TextInput
                                value={boxData[selectedValue].roomName}
                                onChangeText={(text) => handleBoxDataChange('roomName', text)}
                                style={[styles.inputStyle, { width: "70%" }]}
                            />
                        </View>
                        <View style={styles.roomInfoCardRow}>
                            <Text style={[styles.boldText, styles.width30]} >Size:</Text>
                            <View style={styles.sizeInputsContainer}>
                                <TextInput
                                    value={boxData[selectedValue].size.length.toString()}
                                    onChangeText={(text) => {
                                        const newLength = parseFloat(text) || 0;
                                        updatesize(selectedValue, newLength, boxData[selectedValue].size.breadth);
                                    }}
                                    keyboardType="numeric"
                                    style={[styles.inputStyle, { width: "40%" }]}
                                />
                                <Text >X</Text>
                                <TextInput
                                    value={boxData[selectedValue].size.breadth.toString()}
                                    onChangeText={(text) => {
                                        const newBreadth = parseFloat(text) || 0;
                                        updatesize(selectedValue, boxData[selectedValue].size.length, newBreadth);
                                    }}
                                    keyboardType="numeric"
                                    style={[styles.inputStyle, { width: "40%" }]}
                                />

                            </View>
                        </View>
                        <View style={styles.roomInfoCardRow}>
                            <Text style={[styles.boldText, styles.width30]} >Price (₹):</Text>
                            <TextInput
                                value={boxData[selectedValue].price.toString()}
                                onChangeText={(text) => handleBoxDataChange('price', text)}
                                keyboardType="numeric"
                                style={[styles.inputStyle, { width: "70%" }]}
                                placeholder='Price'
                            />
                        </View>
                        <View style={styles.amenitiesRow}>
                            <Text style={[styles.boldText, styles.width30]} >Room Amenities:</Text>
                            <View style={{ width: "100%" }}>
                                <MultiSelect
                                    style={styles.dropdown}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    selectedStyle={styles.selectedStyle}
                                    activeColor={COLORS.primaryLight}
                                    search
                                    data={amenitiesData}
                                    labelField="label"
                                    valueField="value"
                                    placeholder="Select item"
                                    searchPlaceholder="Search..."
                                    value={boxData[selectedValue].amenities}
                                    onChange={item => updateBoxAmenities(item)}
                                    dropdownPosition='top'
                                />
                            </View>
                        </View>
                    </View>
                )}

                <TouchableOpacity onPress={() => createRoomFunction()} style={styles.btn}>
                    <Text style={[styles.btnText, styles.boldText]}>Create Space</Text>
                </TouchableOpacity>


            </SafeAreaView>
        </ScrollView>
    );
};

export default SpaceCompany;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerContainer: {
        width: CONTAINER_WIDTH,
        height: CONTAINER_HEIGHT,
        borderWidth: 1,
        borderColor: '#555',
        // borderStyle: 'dotted',
        overflow: 'hidden',
    },
    column: {
        flexDirection: "column"
    },
    priceContainer: {
        flexDirection: "row",
        paddingVertical: 10,
        justifyContent: "space-between",
        width: "100%",
        marginVertical: 5
    },
    roomTextContainer: {
        flexDirection: "row",
        alignItems: "center"
    },
    priceTextContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 20
    },
    boldText: {
        fontWeight: "bold"
    },
    roomInfoCard: {
        flexDirection: "column",
        padding: 10,
        marginTop: 20,
        borderWidth: 1,
        borderColor: COLORS.gray,
        borderRadius: 10,
        elevation: 5,
        backgroundColor: COLORS.white
    },
    roomInfoCardRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        marginTop: 10
    },
    amenitiesRow: {
        flexDirection: "column",
        width: "100%",
        marginTop: 10,
    },
    width30: {
        width: "30%"
    },
    sizeInputsContainer: {
        width: "70%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"

    },
    box: {
        width: BOX_SIZE,
        height: BOX_SIZE,
        backgroundColor: "transparent",
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        borderWidth: 1
    },
    text: {
        color: COLORS.black,
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 10,
    },
    inputStyle: {
        borderWidth: 1,
        paddingLeft: 10,
        borderRadius: 5,
        borderColor: COLORS.light_gray,
        backgroundColor: COLORS.white
    },
    mt_15: { marginTop: 15 },
    dropdown: {
        height: 50,
        backgroundColor: COLORS.white,
        borderBottomColor: 'gray',
        borderBottomWidth: 0.5,
        width: "100%",
        paddingHorizontal: dynamicSize(10),
        borderRadius: 5,
        borderWidth: 1,
        borderColor: COLORS.light_gray,
        marginTop: dynamicSize(5)
    },
    placeholderStyle: {
        fontSize: 16,

    },
    selectedTextStyle: {
        fontSize: 12,
        color: COLORS.primary
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
    icon: {
        marginRight: 5,
    },
    selectedStyle: {
        borderRadius: 50,
        borderWidth: 1,
        borderColor: COLORS.primary
    },
    btn: {
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 10,
        marginVertical: 20,
        borderRadius: 10
    },
    btnText: {
        color: COLORS.white,
        fontSize: 16
    }
});
