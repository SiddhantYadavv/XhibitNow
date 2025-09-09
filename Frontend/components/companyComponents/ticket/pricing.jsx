import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import BouncyCheckbox from "react-native-bouncy-checkbox"
import COLORS from '../../../app/constants/COLOUR';
import dynamicSize from '../../dynamicSize';
import Ionicons from '@expo/vector-icons/Ionicons';
import Discounts from './discounts';


const FreeEvent = ({ eventData, setEventsData }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Free Event</Text>
        <Text style={styles.description}>Attendees can join without payment</Text>
      </View>
      <Ionicons name="ticket-outline" size={dynamicSize(60)} color={COLORS.primary} />
    </View>
  )
}


const PaidEvent = ({ eventData, setEventsData }) => {
  return (
    <View style={styles.paidEventContainer}>
      <Text style={styles.paidEventTitle}>Ticket Price</Text>
      <TextInput 
      value={eventData.ticketPrice}
      onChangeText={(val)=>{
        setEventsData((prev)=>({...prev,ticketPrice:Number(val)}))
      }}
      style={[styles.input, { marginBottom: 10 }]} 
      keyboardType='number-pad' 
      placeholder='Enter amount (₹)' />

      <Discounts eventData={eventData} setEventsData={setEventsData}/>

    </View>
  )
}



const Pricing = ({ eventData, setEventsData }) => {

  const [eventType, setEventType] = useState("Free event");

  const handlePress = (option) => {
    setEventsData((prev) => ({ ...prev, eventType: option }));
    // setEventType(option === eventType ? "" : option);
  };

  return (
    <View>

      <View style={[styles.eventTypeContainer, { marginHorizontal: dynamicSize(0), marginTop: dynamicSize(10) }]}>
        <View style={styles.eventTypeHeader}>
          <Text style={styles.eventTypeHeaderText}>Event Type</Text>
        </View>
        <View style={styles.eventTypeOptions}>
          <View style={styles.eventTypeOption}>
            <BouncyCheckbox
              size={20}
              fillColor={COLORS.primary}
              text="User"
              iconStyle={{ borderColor: "red" }}
              innerIconStyle={{ borderWidth: 2 }}
              disableText={true}
              onPress={() => {
                handlePress('Free')
                setEventsData((prev)=>({...prev,ticketPrice:null,discountCode:null,discountPercentage:null}))
              }}
              isChecked={eventData.eventType === 'Free'}
            />
            <Text onPress={() => handlePress('Free')} style={styles.eventTypeText}>Free event</Text>
          </View>

          <View style={[styles.eventTypeOption, { marginLeft: dynamicSize(10) }]}>
            <BouncyCheckbox
              size={20}
              fillColor={COLORS.primary}
              text="User"
              iconStyle={{ borderColor: "red" }}
              innerIconStyle={{ borderWidth: 2 }}
              disableText={true}
              onPress={() => handlePress("Paid")}
              isChecked={eventData.eventType === "Paid"}
            />
            <Text onPress={() => handlePress("Paid")} style={styles.eventTypeText}>Paid event</Text>
          </View>

        </View>
      </View>

      {eventData.eventType === "Free" ?
        <FreeEvent eventData={eventData} setEventsData={setEventsData} />
        :
        <PaidEvent eventData={eventData} setEventsData={setEventsData} />
      }



    </View>
  )
}

export default Pricing

const styles = StyleSheet.create({

  container: {
    marginTop: dynamicSize(10),
    paddingHorizontal: dynamicSize(20),
    paddingVertical: dynamicSize(10),
    borderRadius: dynamicSize(5),
    justifyContent: 'space-between',
    backgroundColor: COLORS.lighter_gray,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: dynamicSize(16),
    fontWeight: 'bold',
    paddingTop: dynamicSize(10),
  },
  description: {
    fontSize: dynamicSize(12),
    color: COLORS.light_gray,
    paddingVertical: dynamicSize(10),
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
    paddingLeft: dynamicSize(10)
  },
  eventTypeContainer: {
    backgroundColor: COLORS.lighter_gray,
    marginHorizontal: -10,
    alignItems: "center",
  },
  eventTypeHeader: {
    width: "95%",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.dark_gray,
    paddingVertical: dynamicSize(10)
  },
  eventTypeHeaderText: {
    textAlign: "center",
    fontSize: dynamicSize(16),
    fontWeight: "bold"
  },
  eventTypeOptions: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: dynamicSize(10)
  },
  eventTypeOption: {
    flexDirection: "row",
    alignItems: "center"
  },
  eventTypeText: {
    marginLeft: dynamicSize(2)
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
  paidEventContainer: {
    marginTop: dynamicSize(10),
    padding: dynamicSize(10),
    borderRadius: dynamicSize(5),
  },
  paidEventTitle: {
    fontSize: dynamicSize(16),
    fontWeight: 'bold',
  },
  paidEventPreviewContainer: {
    marginVertical: dynamicSize(10),
    paddingVertical: dynamicSize(10),
    borderWidth: 1,
    borderRadius: dynamicSize(5),
    borderColor: COLORS.gray,
  },
  paidEventPreviewTitle: {
    fontSize: dynamicSize(16),
    fontWeight: 'bold',
    paddingHorizontal: dynamicSize(10),
  },
  paidEventRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: dynamicSize(10),
    borderBottomWidth: 1,
    paddingBottom: dynamicSize(5),
    borderColor: COLORS.gray,
  },
  paidEventBaseLabel: {
    fontSize: dynamicSize(14),
    color: COLORS.light_gray,
  },
  paidEventDiscountTitle: {
    fontSize: dynamicSize(16),
    fontWeight: 'bold',
    paddingHorizontal: dynamicSize(10),
    color: COLORS.light_gray,
  },
  paidEventDiscountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: dynamicSize(10),
    borderBottomWidth: 1,
    paddingBottom: dynamicSize(5),
    borderColor: COLORS.gray,
  },
  paidEventDiscountCode: {
    fontSize: dynamicSize(14),
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    paddingVertical: dynamicSize(3),
    paddingHorizontal: dynamicSize(10),
    borderRadius: 50,
  },
  paidEventFinalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: dynamicSize(10),
    paddingTop: dynamicSize(5),
  },
  paidEventFinalLabel: {
    fontSize: dynamicSize(14),
  },
})