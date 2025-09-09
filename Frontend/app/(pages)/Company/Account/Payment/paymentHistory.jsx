import { StyleSheet, Text, View, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import React, { useRef } from 'react';
import COLORS from '../../../../constants/COLOUR';
import dynamicSize from '../../../../../components/dynamicSize';
import { captureRef } from 'react-native-view-shot';
// import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';
import { toast } from 'sonner-native';



const paymentData = [
  { invoice: 'INV001', date: '2025-04-01', amount: '$120.00', status: 'Paid' },
  { invoice: 'INV002', date: '2025-04-02', amount: '$85.00', status: 'Pending' },
  { invoice: 'INV003', date: '2025-04-03', amount: '$199.00', status: 'Paid' },
  { invoice: 'INV004', date: '2025-04-04', amount: '$50.00', status: 'Failed' },
  { invoice: 'INV005', date: '2025-04-05', amount: '$300.00', status: 'Paid' },
  { invoice: 'INV006', date: '2025-04-06', amount: '$120.00', status: 'Paid' },
  { invoice: 'INV007', date: '2025-04-07', amount: '$60.00', status: 'Pending' },
  { invoice: 'INV008', date: '2025-04-08', amount: '$100.00', status: 'Paid' },
  { invoice: 'INV009', date: '2025-04-09', amount: '$210.00', status: 'Failed' },
  { invoice: 'INV010', date: '2025-04-10', amount: '$75.00', status: 'Paid' }

];

const PaymentHistory = () => {

  const showToastSuccess = (text) => {
    toast.success(text)
  };

  const showToastFail = (text) => {
    toast.error(text)
  };

  const viewRef = useRef();

  const captureView = async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission to access media library is required!');
        return;
      }

      const uri = await captureRef(viewRef, {
        format: 'jpg',
        quality: 1,
      });

      const asset = await MediaLibrary.createAssetAsync(uri);
      await MediaLibrary.createAlbumAsync('Invoices', asset, false);
      showToastSuccess('Invoice image saved to gallery!');
      // await Sharing.shareAsync(uri);
    } catch (err) {
      showToastFail('Failed to capture view');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={{ backgroundColor: COLORS.white }} ref={viewRef} collapsable={false}>
      <View style={styles.headerRow}>
        <Text style={styles.headerCell}>Invoice</Text>
        <Text style={styles.headerCell}>Date</Text>
        <Text style={styles.headerCell}>Amount</Text>
        <Text style={styles.headerCell}>Status</Text>
      </View>
        {paymentData.map((item, index) => (
          <View key={index} style={styles.row}>
            <Text style={styles.cell}>{item.invoice}</Text>
            <Text style={styles.cell}>{item.date}</Text>
            <Text style={styles.cell}>{item.amount}</Text>
            <Text
              style={[
                styles.cell,
                {
                  backgroundColor:
                    item.status === 'Paid' ? COLORS.primary : COLORS.red,
                  paddingVertical: dynamicSize(5),
                  color: COLORS.white,
                  marginHorizontal: dynamicSize(10)
                },
              ]}
            >
              {item.status}
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity onPress={captureView} style={styles.btnStyle}>
        <Text style={styles.textStyle}>Download invoices</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default PaymentHistory;

const styles = StyleSheet.create({
  container: {
    padding: dynamicSize(10),
    backgroundColor: COLORS.white,
    // height:"80%"
    paddingBottom: dynamicSize(100)
  },
  title: {
    fontSize: dynamicSize(16),
    fontWeight: 'bold',
    marginBottom: dynamicSize(16),
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: dynamicSize(1),
    borderBottomColor: '#ccc',
    paddingBottom: dynamicSize(8),
    marginBottom: dynamicSize(8),
  },
  headerCell: {
    flex: 1,
    fontWeight: 'bold',
    color: '#333',
    textAlign: "center"
  },
  row: {
    flexDirection: 'row',
    paddingVertical: dynamicSize(8),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: "center"
  },
  cell: {
    flex: 1,
    color: '#444',
    textAlign: "center",
    fontSize:dynamicSize(12)
  },
  btnStyle: {
    backgroundColor: COLORS.primary,
    paddingVertical: dynamicSize(10),
    borderRadius: dynamicSize(5),
    marginVertical: dynamicSize(10)
  },
  textStyle: {
    textAlign: "center",
    color: COLORS.white,
    fontWeight: "bold"
  }
});