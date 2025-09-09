import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';
import COLORS from '../../app/constants/COLOUR';
import dynamicSize from '../../components/dynamicSize';
// import { TextInput, TouchableWithoutFeedback } from 'react-native-gesture-handler';

const CreateRoomDetail = ({ eventData, setEventsData }) => {
  const eventCategory = ["Conference", "Training", "Workshop", "Meeting", "Presentation", "Others"]
  const themeCategory = ["Business", "Category", "Education", "Health", "Finance", "Marketing", "Science"]

  return (
    <View style={styles.container}>
      <Text style={styles.detailsText}>Details</Text>
      <Text style={styles.titleText}>Event Details</Text>
      <Text style={styles.subtitleText}>Provide Information about your event</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Event Name</Text>
        <TextInput
          value={eventData.eventName}
          onChangeText={(val) =>
            setEventsData((prev) => ({ ...prev, eventName: val }))
          }
          style={styles.input}
          placeholder='Enter event name'
        />
        <Text style={[styles.inputLabel, styles.marginClass]}>Description</Text>
        <TextInput
          value={eventData.description}
          onChangeText={(val) =>
            setEventsData((prev) => ({ ...prev, description: val }))
          }
          style={styles.textArea}
          placeholder="Describe your event"
          placeholderTextColor={COLORS.dark_gray}
          multiline={true}
          numberOfLines={4}
          textAlignVertical="top"
        />
        <Text style={[styles.inputLabel, styles.marginClass]}>Category</Text>
        <View style={[styles.categoryContainer, styles.marginClass]}>
          {eventCategory.map((item, index) => {
            return (
              <TouchableOpacity onPress={() =>
                setEventsData((prev) => ({ ...prev, category: item }))
              }
                key={index}
                style={[styles.categoryItem, { backgroundColor: eventData.category === item ? COLORS.primary : COLORS.white }]}>
                <Text style={{ fontSize: dynamicSize(12), color: eventData.category === item ? COLORS.white : COLORS.black }}>{item}</Text>
              </TouchableOpacity>
            )
          })}
        </View>
        <Text style={[styles.inputLabel, styles.marginClass]}>Theme (Optional)</Text>
        <View style={[styles.categoryContainer, styles.marginClass]}>
          {themeCategory.map((item, index) => {
            return (
              <TouchableOpacity onPress={() =>
                setEventsData((prev) => ({ ...prev, theme: item }))
              }
                key={index}
                style={[styles.categoryItem, { backgroundColor: eventData.theme === item ? COLORS.primary : COLORS.white }]}>
                <Text style={{ fontSize: dynamicSize(12), color: eventData.theme === item ? COLORS.white : COLORS.black }}>{item}</Text>
              </TouchableOpacity>
            )
          })}
        </View>

      </View>
    </View>
  )
}

export default CreateRoomDetail

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingTop: dynamicSize(20),
    paddingHorizontal: dynamicSize(10),
  },
  detailsText: {
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    width: dynamicSize(100),
    textAlign: "center",
    paddingVertical: dynamicSize(5),
    paddingHorizontal: dynamicSize(20),
    borderRadius: dynamicSize(50),
    fontWeight: "bold",
  },
  titleText: {
    fontWeight: "bold",
    fontSize: dynamicSize(16),
    paddingTop: dynamicSize(5),
  },
  subtitleText: {
    fontSize: dynamicSize(12),
    paddingTop: dynamicSize(2),
  },
  inputContainer: {
    marginVertical: dynamicSize(10),
  },
  inputLabel: {
    fontSize: dynamicSize(14),
    fontWeight: "bold",
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
    paddingLeft:dynamicSize(10)
  },
  textArea: {
    backgroundColor: COLORS.white,
    height: dynamicSize(100),
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
    paddingLeft:dynamicSize(10)
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  categoryItem: {
    borderWidth: 1,
    borderColor: COLORS.light_gray,
    borderRadius: 50,
    paddingVertical: dynamicSize(5),
    paddingHorizontal: dynamicSize(10),
    marginRight: dynamicSize(10),
    marginTop: dynamicSize(5),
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
  nextButton: {
    borderWidth: 1,
    borderColor: COLORS.gray,
    backgroundColor: COLORS.primary,
    paddingVertical: dynamicSize(10),
    width: dynamicSize(100),
    borderRadius: dynamicSize(5),
  },
  prevButtonText: {
    textAlign: "center",
    color: COLORS.dark_gray,
  },
  nextButtonText: {
    textAlign: "center",
    color: COLORS.white,
  },
  marginClass: {
    marginTop: dynamicSize(5)
  }
});
