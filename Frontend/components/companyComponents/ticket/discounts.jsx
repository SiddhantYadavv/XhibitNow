import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import dynamicSize from '../../dynamicSize'
import COLORS from '../../../app/constants/COLOUR'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { toast } from 'sonner-native';

const Discounts = ({ eventData, setEventsData }) => {

  const [discount, setDiscount] = useState([]);

  const addDiscount = () => {
    if (eventData.discountCode && eventData.discountPercentage) {
      const newDiscount = {
        id: discount.length + 1,
        code: eventData.discountCode,
        percentage: parseInt(eventData.discountPercentage),
      };
      setDiscount([...discount, newDiscount]);
      setEventsData((prev)=>({...prev,discountCode:""}));
      setEventsData((prev)=>({...prev,discountPercentage:""}));
    } else {
      showToastFail('Please fill out both fields.');
    }
  };

  const removeDiscount = (id) => {
    setDiscount(discount.filter(item => item.id !== id));
  };

  const showToastFail = (text) => {
    toast.error(text)
  };


  return (
    <View>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Discount</Text>
        <View style={styles.formContainer}>
          <View style={[styles.inputContainer,{marginRight:10}]}>
            <Text>Discount Code</Text>
            <TextInput
              style={styles.textInputStyle}
              placeholder='Enter Code'
              value={eventData.discountCode}
              onChangeText={(text) => setEventsData((prev)=>({...prev,discountCode:text}))}
            />
          </View>
          <View>
            <Text>Discount %</Text>
            <TextInput
              style={styles.textInputStyle}
              placeholder='Enter %'
              keyboardType='number-pad'
              value={eventData.discountPercentage}
              onChangeText={(text) => setEventsData((prev)=>({...prev,discountPercentage:Number(text)}))}
            />
          </View>
          {/* <View style={styles.addButtonContainer}>
            <TouchableOpacity style={styles.addButton} onPress={addDiscount}>
              <Text style={styles.addButtonText}>+ Add</Text>
            </TouchableOpacity>
          </View> */}
        </View>

        {discount.map((item, index) => {
          return (
            <View key={index} style={styles.discountItem}>
              <View style={styles.discountDetails}>
                <Text style={styles.discountCode}>{item.code}</Text>
                <Text style={styles.discountPercentage}>{item.percentage}%</Text>
              </View>
              <TouchableOpacity onPress={() => removeDiscount(item.id)}>
                <MaterialCommunityIcons name="delete-outline" size={24} color={COLORS.red} />
              </TouchableOpacity>
            </View>
          );
        })}
      </View>

      
    </View>
  );
};

export default Discounts;

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: COLORS.lighter_gray,
    paddingHorizontal: dynamicSize(10),
    paddingVertical: dynamicSize(20),
  },
  headerText: {
    fontSize: dynamicSize(15),
    fontWeight: "bold",
    paddingBottom: dynamicSize(10),
  },
  formContainer: {
    flexDirection: "row",
    // justifyContent: "space-between",
  },
  inputContainer: {
    width: "40%",
  },
  textInputStyle: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: dynamicSize(5),
    marginTop: dynamicSize(5),
    fontSize: dynamicSize(14),
    paddingHorizontal: dynamicSize(10),
  },
  addButtonContainer: {
    justifyContent: "flex-end",
  },
  addButton: {
    borderRadius: dynamicSize(5),
    backgroundColor: COLORS.primary,
    paddingVertical: dynamicSize(10),
    paddingHorizontal: dynamicSize(15),
  },
  addButtonText: {
    color: COLORS.white,
  },
  discountItem: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderRadius: dynamicSize(5),
    borderWidth: 1,
    borderColor: COLORS.gray,
    padding: dynamicSize(10),
    justifyContent: "space-between",
    marginTop: dynamicSize(10),
  },
  discountDetails: {
    flexDirection: "row",
    alignItems: "center",
  },
  discountCode: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: dynamicSize(50),
    paddingHorizontal: dynamicSize(10),
    paddingVertical: dynamicSize(5),
    color: COLORS.primary,
  },
  discountPercentage: {
    paddingLeft: dynamicSize(20),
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
