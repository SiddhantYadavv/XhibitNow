import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import COLORS from '../../app/constants/COLOUR';
import dynamicSize from '../../components/dynamicSize';
import { TextInput, TouchableWithoutFeedback } from 'react-native-gesture-handler';
import DateTimePicker from 'react-native-ui-datepicker';
import Feather from '@expo/vector-icons/Feather';
import { Dropdown } from 'react-native-element-dropdown';

const CreateRoomDateAndTime = ({ eventData, setEventsData }) => {
    const eventCategory = ["Conference", "Training", "Workshop", "Meeting", "Presentation", "Others"]
    const themeCategory = ["Business", "Category", "Education", "Health", "Finance", "Marketing", "Science"]


    const hoursData = Array.from({ length: 24 }, (_, index) => ({
        label: (index + 1).toString().padStart(2, '0'),
        value: (index + 1).toString(),
    }));
    const minutesData = Array.from({ length: 12 }, (_, index) => ({
        label: (index * 5).toString().padStart(2, '0'),  // "00", "05", "10", "15", etc.
        value: (index * 5).toString(),
    }));
    const durationsData = Array.from({ length: 24 }, (_, index) => ({
        label: (index + 1).toString() + " Hours",
        value: (index + 1).toString(),
    }));

    const [isCalOpen, setIsCalOpen] = useState(false)
    const [selectedDate, setSelectedDate] = useState()

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Date and Time</Text>
            <Text style={styles.subTitle}>Date and Time</Text>
            <Text style={styles.subText}>Set when your event will take place</Text>

            <View style={styles.dateSection}>
                <Text style={styles.inputLabel}>Date</Text>
                <TouchableOpacity onPress={() => setIsCalOpen(!isCalOpen)} style={styles.dateButton}>
                    <Feather name="calendar" size={dynamicSize(20)} color={COLORS.black} />
                    <Text style={styles.dateButtonText}>{isCalOpen ? "Close Calender" : eventData.date.split("-").reverse().join("-")}</Text>
                </TouchableOpacity>

                {isCalOpen && <DateTimePicker
                    mode="single"
                    date={eventData.date}
                    onChange={({ date }) => {
                        const selectedDate = new Date(date)
                        const day = String(selectedDate.getDate()).padStart(2, '0');
                        const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
                        const year = selectedDate.getFullYear()
                        const finalDate = `${year}-${month}-${day}`

                        setEventsData((prev) => ({ ...prev, date: finalDate }))
                        setIsCalOpen(false)
                    }}
                />}
                <Text style={[styles.inputLabel, { marginTop: dynamicSize(10) }]}>Time</Text>
                <View style={styles.timeSection}>
                    <Dropdown
                        style={styles.input}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        itemTextStyle={styles.placeholderStyle}
                        iconStyle={styles.iconStyle}
                        data={hoursData}
                        maxHeight={200}
                        dropdownPosition='bottom'
                        labelField="label"
                        valueField="value"
                        placeholder={!eventData.time.hours ? "Hours" : eventData.time.hours}
                        searchPlaceholder="Search hours..."
                        value={eventData.time.hours}
                        onChange={item => {
                            setEventsData(prev => ({
                                ...prev,
                                time: {
                                    ...prev.time,
                                    hours: Number(item.value)
                                }
                            }));
                        }}
                    />
                    <Dropdown
                        style={styles.input}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        itemTextStyle={styles.placeholderStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={minutesData}
                        maxHeight={200}
                        dropdownPosition='bottom'
                        labelField="label"
                        valueField="value"
                        placeholder={!eventData.time.minutes ? "Minutes" : eventData.time.minutes}
                        searchPlaceholder="Search Minutes..."
                        value={eventData.time.minutes}
                        onChange={item => {
                            setEventsData((prev) => ({ ...prev, time: { ...prev.time, minutes: Number(item.value) } }));
                        }}
                    />
                </View>

                <Text style={styles.inputLabel}>Duration</Text>
                <View style={styles.timeSection}>
                    <Dropdown
                        style={styles.inputDuration}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        itemTextStyle={styles.placeholderStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={durationsData}
                        maxHeight={300}
                        dropdownPosition='bottom'
                        labelField="label"
                        valueField="value"
                        placeholder={!eventData.duration ? "Duration" : eventData.duration}
                        searchPlaceholder="Search duration..."
                        value={eventData.duration}
                        onChange={item => {
                            setEventsData((prev) => ({ ...prev, duration: Number(item.value) }));
                        }}
                    />
                </View>

                {/* <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.prevButton}>
                        <Text style={styles.prevButtonText}>Previous</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.nextButton}>
                        <Text style={styles.buttonText}>Next</Text>
                    </TouchableOpacity>
                </View> */}
            </View>
        </View>
    )
}

export default CreateRoomDateAndTime

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingTop: dynamicSize(20),
        paddingHorizontal: dynamicSize(10),
    },
    title: {
        color: COLORS.primary,
        backgroundColor: COLORS.primaryLight,
        width: dynamicSize(150),
        textAlign: "center",
        paddingVertical: dynamicSize(5),
        paddingHorizontal: dynamicSize(20),
        borderRadius: dynamicSize(50),
        fontWeight: "bold",
    },
    subTitle: {
        fontWeight: "bold",
        fontSize: dynamicSize(16),
        paddingTop: dynamicSize(5),
    },
    subText: {
        fontSize: dynamicSize(12),
        paddingTop: dynamicSize(2),
    },
    dateSection: {
        marginVertical: dynamicSize(10),
    },
    inputLabel: {
        fontSize: dynamicSize(14),
        fontWeight: "bold",
    },
    dateButton: {
        marginTop: dynamicSize(5),
        backgroundColor: COLORS.white,
        borderRadius: dynamicSize(5),
        borderColor: COLORS.gray,
        alignItems: "center",
        padding: dynamicSize(15),
        borderWidth: 1,
        flexDirection: "row",
    },
    dateButtonText: {
        paddingLeft: dynamicSize(10),
        color: COLORS.black,
        fontSize: dynamicSize(14)
    },
    timeSection: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
    },
    input: {
        height: dynamicSize(50),
        width: "49%",
        borderColor: COLORS.gray,
        borderWidth: dynamicSize(1),
        borderRadius: dynamicSize(8),
        marginBottom: dynamicSize(15),
        paddingHorizontal: dynamicSize(15),
        fontSize: dynamicSize(14),
        backgroundColor: COLORS.white,
    },
    inputDuration: {
        height: dynamicSize(50),
        width: "100%",
        borderColor: COLORS.gray,
        borderWidth: dynamicSize(1),
        borderRadius: dynamicSize(8),
        marginBottom: dynamicSize(15),
        paddingHorizontal: dynamicSize(15),
        fontSize: dynamicSize(14),
        backgroundColor: COLORS.white,
    },
    placeholderStyle: {
        fontSize: dynamicSize(14),
    },
    selectedTextStyle: {
        fontSize: dynamicSize(14),
    },
    inputSearchStyle: {
        height: dynamicSize(40),
        fontSize: 14,
    },
    iconStyle: {
        width: dynamicSize(20),
        height: dynamicSize(20),
    },
    buttonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: dynamicSize(40),
    },
    prevButton: {
        borderWidth: 1,
        borderColor: COLORS.gray,
        backgroundColor: COLORS.lighter_gray,
        paddingVertical: dynamicSize(10),
        width: dynamicSize(100),
        borderRadius: dynamicSize(5),
    },
    prevButtonText: {
        textAlign: "center",
        color: COLORS.dark_gray,
    },
    nextButton: {
        borderWidth: 1,
        borderColor: COLORS.gray,
        backgroundColor: COLORS.primary,
        paddingVertical: dynamicSize(10),
        width: dynamicSize(100),
        borderRadius: dynamicSize(5),
    },
    buttonText: {
        textAlign: "center",
        color: COLORS.white,
    },
});
