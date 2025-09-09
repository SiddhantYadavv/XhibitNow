import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import COLORS from '../../../../constants/COLOUR'
import dynamicSize from '../../../../../components/dynamicSize'
import AntDesign from '@expo/vector-icons/AntDesign';

const PaymentMethod = () => {

  const cardData = [
    {
      cardName: "Visa **** 3456",
      expiry: "08/25",
      isDefault: true
    },
    {
      cardName: "Mastercard **** 4412",
      expiry: "08/25",
      isDefault: false
    }
  ]

  return (
    <ScrollView overScrollMode='never' showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>

      <View style={[styles.innerContainerStyle, styles.marginTop]}>
        <Text style={styles.headingText}>Subscription</Text>
        <Text style={styles.normalText}>Manage your subscription plan</Text>
        <View style={[styles.innerContainerStyle, styles.marginTop]}>
          <View style={styles.changePlanContainer}>
            <View>
              <Text style={styles.headingText}>Pro Plan</Text>
              <Text style={styles.normalText}>Rs. 5000 per month</Text>
            </View>
            <View>
              <TouchableOpacity style={styles.changePlanBtn}>
                <Text style={styles.subHeadingText}>Change Plan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={styles.switchContainer}>
          <Switch />
          <Text style={styles.headingText}>Auto re-new subscription</Text>
        </View>
      </View>


      <View style={[styles.innerContainerStyle, styles.marginTop]}>
        <Text style={styles.headingText}>Payment Methods</Text>
        <Text style={styles.normalText}>Manage your payment method</Text>
        {cardData.map((item, index) => {
          return (
            <View key={index} style={[styles.innerContainerStyle, styles.marginTop, styles.cardContainer]}>
              <View style={styles.div1}>
                <AntDesign name="creditcard" size={dynamicSize(20)} color="black" />
                <View style={{ marginLeft: dynamicSize(10), width: "50%" }}>
                  <Text style={styles.headingText}>{item.cardName}</Text>
                  <Text style={[styles.normalText]}>Expires {item.expiry}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row" }}>
                {item.isDefault && <View style={styles.defaultBtn}>
                  <Text style={[styles.normalText, { color: COLORS.primary, textAlign: "center" }]}>Default</Text>
                </View>}
                <TouchableOpacity style={styles.editBtn}>
                  <Text style={[styles.normalText, { textAlign: "center" }]}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          )
        })}
        <TouchableOpacity style={[styles.innerContainerStyle, styles.marginTop, { flexDirection: "row", marginHorizontal: dynamicSize(10), alignItems: "center", justifyContent: "center" }]}>
          <AntDesign name="pluscircleo" size={dynamicSize(20)} color="black" />
          <Text style={[styles.subHeadingText, { marginLeft: dynamicSize(10) }]}>Add Payment method</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  )
}

export default PaymentMethod

const styles = StyleSheet.create({
  container: {
    padding: dynamicSize(10),
    backgroundColor: COLORS.white,
    // height:"80%"
    paddingBottom: dynamicSize(100)
  },
  innerContainerStyle: {
    borderWidth: 1,
    borderRadius: dynamicSize(5),
    borderColor: COLORS.gray,
    padding: dynamicSize(10)
  },
  headingText: {
    fontSize: dynamicSize(16),
    fontWeight: "bold"
  },
  subHeadingText: {
    fontSize: dynamicSize(14),
    fontWeight: "bold"
  },
  normalText: {
    fontSize: dynamicSize(12)
  },
  changePlanContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  changePlanBtn: {
    borderWidth: 1,
    borderColor: COLORS.gray,
    elevation: 5,
    backgroundColor: COLORS.white,
    padding: dynamicSize(10),
    borderRadius: dynamicSize(5)
  },
  marginTop: {
    marginTop: dynamicSize(20)
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  div1: { flexDirection: "row", alignItems: "center" },
  defaultBtn: {
    borderWidth: 1,
    padding: dynamicSize(5),
    borderColor: COLORS.primaryLight,
    paddingHorizontal: dynamicSize(10),
    borderRadius:dynamicSize(5)
  },
  editBtn: {
    borderWidth: 1,
    padding: dynamicSize(5),
    borderColor: COLORS.gray,
    paddingHorizontal: dynamicSize(10),
    marginLeft: dynamicSize(10),
    borderRadius:dynamicSize(5)
  }
})