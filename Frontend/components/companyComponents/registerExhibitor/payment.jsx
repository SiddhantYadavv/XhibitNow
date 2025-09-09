import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import COLORS from '../../../app/constants/COLOUR'
import dynamicSize from '../../dynamicSize'

const Payment = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Payment Information</Text>
      <Text style={styles.subtitle}>Complete your purchase</Text>
      <Text style={[styles.title,{marginTop:dynamicSize(10)}]}>Apply Discount Code</Text>

      <View style={styles.inputContainer}>
       <TextInput style={styles.inputField}/>
       <TouchableOpacity style={styles.applyButton}>
        <Text style={styles.applyText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Payment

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
  inputContainer:{
    flexDirection:"row",
    paddingTop:dynamicSize(10),
    justifyContent:"center"
  },
  inputField:{
    borderWidth:1,
    width:"70%",
    borderRadius:dynamicSize(5),
    borderColor:COLORS.gray,
    paddingHorizontal:dynamicSize(10)
  },
  applyButton:{
    backgroundColor:COLORS.primary,
    justifyContent:"center",
    alignItems:"center",
    width:dynamicSize(80),
    marginLeft:dynamicSize(10),
    borderRadius:dynamicSize(5)
  },
  applyText:{
    color:COLORS.white,
    fontWeight:"bold"
  }
});
