import { BackHandler, StyleSheet, Text, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect, useLocalSearchParams, useNavigation } from 'expo-router'
import SpaceActivityComponent from '../../../../components/companyComponents/Activity/spaceActivityComponent'
import EventActivityComponent from '../../../../components/companyComponents/Activity/eventActivityComponent'
import ExhibitorActivityComponent from '../../../../components/companyComponents/Activity/exhibitorActivityComponent'
import PaymentHistory from '../../../(insideApp)/(tabs)/PaymentHistory'
import COLORS from '../../../constants/COLOUR';
import { useCallback } from 'react';

const ActivityPage = () => {
    const { page } = useLocalSearchParams()
    const navigation = useNavigation()

     useFocusEffect(
        useCallback(() => {
            const onBackPress = () => {
                if(page==="Space"){
                    navigation.popToTop()
                }else{
                    navigation.popToTop(); // Navigate to root of the stack
                    return true; // Prevent default back behavior
                }
            };

            BackHandler.addEventListener('hardwareBackPress', onBackPress);

            return () =>
                BackHandler.removeEventListener('hardwareBackPress', onBackPress);
        }, [navigation])
    );

    return (
        <View style={{paddingBottom:150}}>
            <View style={styles.headerContainer}>
                <Ionicons name="arrow-back-outline" size={24} color="black" onPress={() => navigation.popToTop()} />
                <Text style={styles.headerText}>Activity</Text>
                <View></View>
            </View>
            {
                page === "Space" ? <SpaceActivityComponent /> :
                    page === "Events" ? <EventActivityComponent /> :
                        page === "Exhibitors" ? <ExhibitorActivityComponent /> :
                            <PaymentHistory />
            }
        </View>
    )
}

export default ActivityPage

const styles = StyleSheet.create({
    headerContainer: {
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: "row",
        padding: 10,
        paddingTop: 30,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray
    },
    headerText: {
        fontSize: 20,
        fontWeight: "500",
    },
})