import * as React from 'react';
import { Modal, Portal, Text, Button } from 'react-native-paper';
import dynamicSize from '../../dynamicSize';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import COLORS from '../../../app/constants/COLOUR';

const ViewModal = ({ viewModalVisible, hideViewModalModal, currentData }) => {


    return (
        <Portal>
            <Modal visible={viewModalVisible} onDismiss={hideViewModalModal} contentContainerStyle={styles.modalStyle}>
                <View style={styles.fullWidth}>
                    <View style={styles.roomNameContainer}>
                        <View>
                            <Text style={styles.textHeading}>{currentData?.roomName}</Text>
                            <Text style={styles.textSubHeading}>{currentData?.floor}</Text>
                        </View>
                        <TouchableOpacity onPress={() => hideViewModalModal()}>
                            <Feather name="x-circle" size={dynamicSize(24)} color="black" />
                        </TouchableOpacity>
                    </View>
                    <View style={[styles.roomNameContainer, styles.paddingTop]}>
                        <View>
                            <Text style={styles.textHeading}>Status</Text>
                            <Text style={styles.textSubHeading}>{currentData?.availabilityStatus}</Text>
                        </View>
                        <View>
                            <Text style={styles.textHeading}>Price</Text>
                            <Text style={styles.textSubHeading}>₹ {currentData?.price}</Text>
                        </View>
                    </View>
                    <View style={styles.paddingTop}>
                        <Text style={styles.textHeading}>Capacity</Text>
                        <View style={styles.capacityTextContainer}>
                            <Feather name="users" size={dynamicSize(16)} color="black" />
                            <Text style={[styles.textSubHeading, { paddingLeft: dynamicSize(10) }]}>{currentData?.capacity} persons</Text>
                        </View>
                    </View>
                    <View style={styles.paddingTop}>
                        <Text style={styles.textHeading}>Amenities</Text>
                        <View style={styles.amenitiesContainer}>
                            {currentData?.amenities.map((item, index) => {
                                return (
                                    <View key={index} style={styles.amenitiesChip}>
                                        <Text style={styles.textSubHeading}>{item}</Text>
                                    </View>
                                )
                            })}
                        </View>
                    </View>
                    <View style={styles.paddingTop}>
                        <Text style={styles.textHeading}>Description</Text>
                        <View style={styles.capacityTextContainer}>
                            <Text style={styles.textSubHeading}>{currentData?.description}</Text>
                        </View>
                    </View>
                    <View style={styles.btns}>
                        <TouchableOpacity style={styles.editBtn}>
                            <Text style={styles.editBtnText}>Edit Room</Text>
                        </TouchableOpacity>
                        <TouchableOpacity  onPress={() => hideViewModalModal()} style={styles.closeBtn}>
                            <Text style={styles.closeBtnText}>Close</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </Modal>
        </Portal>

    );
};

export default ViewModal;
const styles = StyleSheet.create({
    modalStyle: {
        backgroundColor: 'white',
        marginHorizontal: dynamicSize(10),
        padding: dynamicSize(10),
        borderRadius: dynamicSize(10)
    },
    fullWidth: {
        width: "100%",
    },
    roomNameContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    textHeading: {
        fontSize: dynamicSize(16),
        fontWeight: "bold"
    },
    textSubHeading: {
        fontSize: dynamicSize(12)
    },
    paddingTop: {
        paddingTop: dynamicSize(10)
    },
    capacityTextContainer: {
        flexDirection: "row",
        alignItems: "center"
    },
    amenitiesChip: {
        borderRadius: 50,
        borderWidth: 1,
        borderColor: COLORS.gray,
        marginRight: dynamicSize(10),
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5)
    },
    amenitiesContainer: {
        flexDirection: "row",
        paddingTop: dynamicSize(5)
    },
    btns: {
        flexDirection: "row-reverse",
        paddingTop: dynamicSize(20),
        paddingBottom: dynamicSize(10)
    },
    closeBtn: {
        borderRadius: dynamicSize(5),
        borderWidth: 1,
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        borderColor: COLORS.gray

    },
    closeBtnText: {
        fontSize: dynamicSize(14)
    },
    editBtn: {
        borderRadius: dynamicSize(5),
        marginLeft: dynamicSize(10),
        paddingHorizontal: dynamicSize(10),
        paddingVertical: dynamicSize(5),
        backgroundColor: COLORS.primary

    },
    editBtnText: {
        fontSize: dynamicSize(14),
        color: COLORS.white
    },
})