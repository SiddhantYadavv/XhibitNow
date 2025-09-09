import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons';
import COLORS from '../../../app/constants/COLOUR';
import dynamicSize from '../../dynamicSize';
import DraggableBox from '../DraggableBox';
import { useEffect, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { createRoomExhibitorFunction } from '../../../Service/Company/exhibitorApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { toast } from "sonner-native"
import RazorpayCheckout from 'react-native-razorpay';
import { useNavigation } from '@react-navigation/native';
import logo from "../../../assets/test.png"
import axios from 'axios';



const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

const BOX_SIZE = 50;
const CONTAINER_WIDTH = 350;
const CONTAINER_HEIGHT = 300;


const RegisterExhibitor = ({ spaceData, eventId }) => {
  const navigation = useNavigation();


  const [selectedValue, setSelectedValue] = useState(null);
  const [userId, setUserId] = useState(null)
  const [isPaymentLoading, setIsPaymentLoading] = useState(false)


  useEffect(() => {
    const getUserId = async () => {
      try {
        const id = await AsyncStorage.getItem("userId")
        setUserId(id)
      } catch (error) {
        console.log("Cannot fetch User Id")
      }
    }
    getUserId()
  }, [])


  const bookedRooms = (arr) => {
    let length = 0;
    arr.filter(room => {
      if (room.isBooked === true) {
        length += 1;
      }
    });
    return length;
  }
  const availableRooms = (arr) => {
    let length = 0;
    arr.filter(room => {
      if (room.isBooked === false) {
        length += 1;
      }
    });
    return length;
  }

  const showToastSuccess = (text) => {
    toast.success(text)
  };
  const showToastFail = (text) => {
    toast.error(text)
  };

  const createOrder = async (finalAmount) => {
    try {
      if (!finalAmount || isNaN(finalAmount)) {
        throw new Error('Invalid amount provided for order creation');
      }
      const response = await axios.post(`${baseUrl}/payment/createOrder`, { amount: finalAmount });
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error.response?.data || error.message);
    }
  };

  const handlePayment = async (amount) => {
    const finalAmount = Number(amount) * 100
    setIsPaymentLoading(true);
    try {
      const orderData = await createOrder(finalAmount)
      if (!RazorpayCheckout) {
        showToastFail("RazorpayCheckout is not initialized");
        return;
      }

      const options = {
        description: 'Credits towards consultation',
        image: logo,
        currency: 'INR',
        key: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID,
        key_secret: process.env.EXPO_PUBLIC_RAZORPAY_KEY_SECRET,
        amount: finalAmount,
        name: 'Conference',
        order_id: orderData.data.id,
        prefill: {
          email: 'void@razorpay.com',
          contact: '9191919191',
          name: 'Conference',
        },
        theme: { color: COLORS.primary },
      };

      RazorpayCheckout.open(options)
        .then(async (response) => {

          await axios.post(`${process.env.EXPO_PUBLIC_BASE_URL_WITH_IP}/payment/verifyPayment`, {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          return response
        })
        .then((verifyResponse) => {
          bookRoomExhibitor({
            roomId: spaceData.roomList[selectedValue]._id,
            eventId: eventId,
            createdBy: userId,
            razorpay_order_id: verifyResponse.razorpay_order_id,
            razorpay_payment_id: verifyResponse.razorpay_payment_id,
            razorpay_signature: verifyResponse.razorpay_signature
          })
          // navigation.pop()
          setIsPaymentLoading(false);
          setTimeout(() => {
            router.navigate({ pathname: "(pages)/Company/Activity/activityPage", params: { page: "Exhibitors" } })
          }, 1000);

        })
        .catch((error) => {
          showToastFail("Payment Failed")
          setIsPaymentLoading(false);

        });

    } catch (error) {
      showToastFail('Order creation failed')
      console.log("Payment failure:", error.message);
      setIsPaymentLoading(false);

    }

  };


  //-----------------------------TAN-STACK-QUERY---------------------------------

  const { mutate: bookRoomExhibitor, isLoading: bookRoomExhibitorLoading, error: bookRoomExhibitorError } = useMutation({
    mutationFn: (data) => createRoomExhibitorFunction(data),
    onSuccess: (data) => {
      //  router.navigate({pathname:"(tabs)/Home"})
      // navigation.pop()
      showToastSuccess("Room booked successfully")
    },
    onError: (error) => {
      showToastFail(error.message);
    },
  });

  //-----------------------------------------------------------------------------


  return (
    <View>

      <View style={styles.rowStyle}>
        <Ionicons style={{ marginRight: dynamicSize(10) }} name="location-outline" size={dynamicSize(20)} color={COLORS.black} />
        <Text style={styles.headingStyle}>{spaceData.spaceName}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.headingStyle}>Space Details</Text>
        <View style={[styles.rowStyle, styles.rowStyleJustify]}>
          <Text>Booked Rooms</Text>
          <Text>{bookedRooms(spaceData.roomList)}</Text>
        </View>
        <View style={[styles.rowStyle, styles.rowStyleJustify]}>
          <Text>Available Rooms</Text>
          <Text>{availableRooms(spaceData.roomList)}</Text>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.innerContainer}>
          {spaceData.roomList.map((data, index) => (
            <DraggableBox
              key={index}
              data={data}
              index={index}
              // onPositionChange={null}
              setSelectedValue={setSelectedValue}
              selectedValue={selectedValue}
              draggable={false}
            />
          ))}
        </View>
      </View>

      {selectedValue !== null && spaceData.roomList[selectedValue] && (
        spaceData.roomList[selectedValue].isBooked === false ?
          <View style={styles.roomInfoCard}>
            <View style={styles.roomInfoCardRow}>
              <Text style={[styles.boldText, styles.width30]}>Room Name:</Text>
              <Text style={[{ width: "70%" }]}>{spaceData.roomList[selectedValue].roomName}</Text>
            </View>
            <View style={styles.roomInfoCardRow}>
              <Text style={[styles.boldText, styles.width30]} >Size:</Text>
              <View style={styles.sizeInputsContainer}>
                <Text style={[{ width: "10%" }]}>
                  {spaceData.roomList[selectedValue].size.length.toString()}
                </Text>
                <Text >X</Text>
                <Text style={[{ width: "50%" }]}>
                  {spaceData.roomList[selectedValue].size.breadth.toString()}
                </Text>
              </View>
            </View>
            <View style={styles.roomInfoCardRow}>
              <Text style={[styles.boldText, styles.width30]} >Price (₹):</Text>
              <Text style={[{ width: "70%" }]}>
                {spaceData.roomList[selectedValue].price.toString()}
              </Text>
            </View>
            <View style={styles.amenitiesRow}>
              <Text style={[styles.boldText, styles.width30]} >Room Amenities:</Text>
              <View style={styles.chipContainer}>
                {spaceData.roomList[selectedValue].amenities.map((val, index) => {
                  return (
                    <View key={index} style={styles.chip}>
                      <Text>{val}</Text>
                    </View>
                  )
                })}
              </View>
            </View>
            <View style={styles.confirmBtnContainer}>
              <TouchableOpacity
                onPress={() => handlePayment(spaceData.roomList[selectedValue].price)}
                style={styles.confirmBtn}>
                <Text style={styles.confirmBtnText}>Book this room</Text>
              </TouchableOpacity>
            </View>
          </View>
          :
          <View style={[styles.roomInfoCard, { backgroundColor: COLORS.red }]}>
            <Text style={[styles.headingStyle, { color: COLORS.white, textAlign: "center" }]}>
              {spaceData.roomList[selectedValue].roomName} is already booked
            </Text>
          </View>

      )}

    </View>
  )
}

export default RegisterExhibitor

const styles = StyleSheet.create({
  rowStyle: {
    flexDirection: "row"
  },
  rowStyleJustify: {
    justifyContent: "space-between",
    marginTop: dynamicSize(5)
  },
  headingStyle: {
    fontSize: dynamicSize(14),
    fontWeight: "bold",
  },
  card: {
    borderRadius: dynamicSize(5),
    backgroundColor: COLORS.white,
    width: "100%",
    padding: dynamicSize(10),
    marginVertical: dynamicSize(10),

  },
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
  },
  chipContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: dynamicSize(5)
  },
  chip: {
    borderWidth: dynamicSize(1),
    borderRadius: dynamicSize(10),
    paddingVertical: dynamicSize(2),
    paddingHorizontal: dynamicSize(10),
    marginRight: dynamicSize(5),
    borderColor: COLORS.light_gray
  },
  confirmBtnContainer: {
    justifyContent: "center",
    alignItems: "center"
  },
  confirmBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: dynamicSize(5),
    paddingVertical: dynamicSize(7),
    paddingHorizontal: dynamicSize(15)
  },
  confirmBtnText: {
    color: COLORS.white,
    fontWeight: "bold"
  },
})