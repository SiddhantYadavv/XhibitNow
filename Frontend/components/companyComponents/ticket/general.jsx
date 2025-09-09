import { StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import dynamicSize from '../../dynamicSize'
import COLORS from '../../../app/constants/COLOUR'
import Feather from '@expo/vector-icons/Feather';
import DateTimePicker from 'react-native-ui-datepicker';
import { Dropdown } from 'react-native-element-dropdown';


const General = () => {

  const [approval, setApproval] = useState(false)
  const [deadline, setDeadline] = useState(false)
  const [hour, setHour] = useState(null)
  const [minute, setMinute] = useState(null)
  const [duration, setDuration] = useState(null)

  const hoursData = Array.from({ length: 24 }, (_, index) => ({
    label: (index + 1).toString(),
    value: (index + 1).toString(),
  }));
  const minutesData = Array.from({ length: 60 }, (_, index) => ({
    label: (index + 1).toString(),
    value: (index + 1).toString(),
  }));
  const durationsData = Array.from({ length: 24 }, (_, index) => ({
    label: (index + 1).toString() + " Hours",
    value: (index + 1).toString(),
  }));

  const [isCalOpen, setIsCalOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState()

  return (
    <View style={styles.generalConatiner}>

      <Text style={styles.maxCapText}>Maximum Capacity</Text>
      <TextInput style={styles.maxCapInput} placeholder='Number of attendees' keyboardType='number-pad' />

      <View style={styles.approvalContainer}>
        <View style={{ width: "80%" }}>
          <Text style={styles.maxCapText}>Approval Required</Text>
          <Text style={styles.subText} >Attendees need approval before they can join</Text>
        </View>
        <Switch thumbColor={approval ? COLORS.primary : COLORS.lighter_gray} value={approval} onValueChange={() => setApproval(!approval)} />
      </View>

      <View style={styles.approvalContainer}>
        <View style={{ width: "80%" }}>
          <Text style={styles.maxCapText}>Registration Deadline</Text>
          <Text style={styles.subText} >Set a deadline for ticket registration</Text>
        </View>
        <Switch thumbColor={deadline ? COLORS.primary : COLORS.lighter_gray} value={deadline} onValueChange={() => setDeadline(!deadline)} />
      </View>

      {deadline &&
        <View style={styles.dateSection}>
          <Text style={styles.inputLabel}>Date</Text>
          <TouchableOpacity onPress={() => setIsCalOpen(!isCalOpen)} style={styles.dateButton}>
            <Feather name="calendar" size={dynamicSize(20)} color={COLORS.light_gray} />
            <Text style={styles.dateButtonText}>{isCalOpen ? "Close Calender" : "Open Calender"}</Text>
          </TouchableOpacity>

          {isCalOpen && <DateTimePicker
            mode="single"
            date={selectedDate}
            onChange={({ date }) => setSelectedDate(date)}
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
              placeholder={!hour ? "Hours" : hour}
              searchPlaceholder="Search hours..."
              value={hour}
              onChange={item => {
                setHour(item.value);
              }}
            />
            <Dropdown
              style={styles.input}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              itemTextStyle={styles.placeholderStyle}
              iconStyle={styles.iconStyle}
              data={minutesData}
              maxHeight={200}
              dropdownPosition='bottom'
              labelField="label"
              valueField="value"
              placeholder={!minute ? "Minutes" : minute}
              searchPlaceholder="Search Minutes..."
              value={minute}
              onChange={item => {
                setMinute(item.value);
              }}
            />
          </View>

        </View>
      }



    </View>
  )
}

export default General

const styles = StyleSheet.create({
  generalConatiner: {
    marginVertical: dynamicSize(10)
  },
  maxCapText: {
    fontSize: dynamicSize(16),
    fontWeight: "bold"
  },
  maxCapInput: {
    backgroundColor: COLORS.lighter_gray,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
  },
  approvalContainer: {
    flexDirection: "row",
    marginTop: dynamicSize(10)
  },
  subText: {
    fontSize: dynamicSize(12),
    color: COLORS.light_gray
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
    color: COLORS.light_gray,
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
})