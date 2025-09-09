import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import COLORS from '../../../app/constants/COLOUR'
import dynamicSize from '../../dynamicSize'

const AttendeeInfo = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Attendee Information</Text>
      <Text style={styles.subtitle}>Please provide your details</Text>

      <View style={styles.inputContainer}>
        <View style={styles.row}>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput style={styles.input} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput style={styles.input} />
          </View>
        </View>
        <View style={[styles.row, styles.marginTop]}>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput style={styles.input} />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Company/Organisation</Text>
            <TextInput style={styles.input} />
          </View>
        </View>
      </View>
    </View>
  )
}

export default AttendeeInfo

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: COLORS.lighter_gray,
    borderRadius: dynamicSize(5),
    padding: dynamicSize(10)
  },
  title: {
    fontWeight: "bold",
    fontSize: dynamicSize(16)
  },
  subtitle: {
    fontSize: dynamicSize(14),
    color: COLORS.dark_gray
  },
  inputContainer: {
    paddingVertical: dynamicSize(10)
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  inputWrapper: {
    width: "48%"
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    paddingHorizontal: dynamicSize(10)
  },
  marginTop: {
    paddingTop: dynamicSize(5)
  },
  label: {
    fontSize: dynamicSize(14)
  }
});
