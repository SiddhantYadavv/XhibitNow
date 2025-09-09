import { ActivityIndicator, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import COLORS from '../../constants/COLOUR'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router'
import { StatusBar } from 'expo-status-bar';
import { useQuery } from '@tanstack/react-query';
import { fetchSpaceById } from '../../../Service/Company/exhibitorApi';
import RegisterExhibitor from '../../../components/companyComponents/registerExhibitor/registerExhibitorComponent';

const RegisterExibitor = () => {

    const { id,eventId } = useLocalSearchParams()

    //-----------------------------TAN-STACK-QUERY---------------------------------
    const { data: spaceData = [], isLoading: spaceLoading, error: spaceError } = useQuery({
        queryKey: ['space', id],
        queryFn: () => fetchSpaceById(id),
        enabled: !!id
    });
    //-----------------------------------------------------------------------------

    return (
        <ScrollView overScrollMode='never' contentContainerStyle={{ paddingHorizontal: 10 }}>
            <SafeAreaView>
                <StatusBar hidden={false} backgroundColor={COLORS.white} />
                {spaceLoading ? 
                <ActivityIndicator size={"large"} color={COLORS.primary}/>:
                <RegisterExhibitor spaceData={spaceData} eventId={eventId}/>
                }
            </SafeAreaView>
        </ScrollView>
    )
}

export default RegisterExibitor

const styles = StyleSheet.create({

})