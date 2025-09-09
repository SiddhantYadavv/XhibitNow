import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import COLORS from '../../../app/constants/COLOUR'
import dynamicSize from '../../dynamicSize'
import Pricing from './pricing'

const TicketComponent = ({eventData,setEventsData}) => {
  return (
    <View style={styles.generalConatiner}>
    
          <Text style={styles.maxCapText}>Maximum Capacity</Text>
          <TextInput 
          value={eventData.capacity}
          onChangeText={(val)=>{
            setEventsData((prev)=>({...prev,capacity: Number(val)}))
          }}
          style={styles.maxCapInput} 
          placeholder='Number of attendees' 
          keyboardType='number-pad' 
          />

          <Pricing eventData={eventData} setEventsData={setEventsData}/>

    </View>
  )
}

export default TicketComponent

const styles = StyleSheet.create({
    generalConatiner: {
    marginVertical: dynamicSize(10)
  },
  maxCapText: {
    fontSize: dynamicSize(16),
    fontWeight: "bold"
  },
  maxCapInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
    paddingLeft:dynamicSize(10)
  },
})