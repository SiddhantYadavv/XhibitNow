
import { runOnJS } from 'react-native-reanimated';
import { StyleSheet, Text, View, Button, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import {
    GestureDetector,
    Gesture,
} from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated';
import COLORS from '../../app/constants/COLOUR';


const BOX_SIZE = 50;
const CONTAINER_WIDTH = 350;
const CONTAINER_HEIGHT = 300;

const DraggableBox = ({ data, index, onPositionChange, setSelectedValue, selectedValue, draggable }) => {
    const scale = useSharedValue(1);
    const offsetX = useSharedValue(data.position?.x || 0);
    const offsetY = useSharedValue(data.position?.y || 0);
    const startX = useSharedValue(0);
    const startY = useSharedValue(0);

    const dragGesture = Gesture.Pan()
        .onStart(() => {
            startX.value = offsetX.value;
            startY.value = offsetY.value;
        })
        .onUpdate((e) => {
            const scaledWidth = BOX_SIZE * scale.value;
            const scaledHeight = BOX_SIZE * scale.value;

            let nextX = startX.value + e.translationX;
            let nextY = startY.value + e.translationY;

            nextX = Math.max(0, Math.min(nextX, CONTAINER_WIDTH - scaledWidth));
            nextY = Math.max(0, Math.min(nextY, CONTAINER_HEIGHT - scaledHeight));

            offsetX.value = nextX;
            offsetY.value = nextY;

            // Update position in parent state
            if (draggable && onPositionChange) {
                runOnJS(onPositionChange)(index, nextX, nextY);
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: offsetX.value },
            { translateY: offsetY.value },
            { scale: withSpring(scale.value, { damping: 20 }) },
        ],
        backgroundColor: index === selectedValue ? COLORS.primary : 'transparent',
    }));

    const animatedStyleExhibitor = useAnimatedStyle(() => ({
        transform: [
            { translateX: offsetX.value },
            { translateY: offsetY.value },
            { scale: withSpring(scale.value, { damping: 20 }) },
        ],
        backgroundColor: data?.isBooked === true ? COLORS.primary : 'transparent',
        borderWidth: index === selectedValue ? 3 : 1
    }));

    const gestureToUse = draggable ? dragGesture : Gesture.Pan().onStart(() => { });


    return (
        <GestureDetector gesture={gestureToUse}>
            <Animated.View
                onTouchStart={() => setSelectedValue(index)}
                style={[styles.box, draggable ? animatedStyle : animatedStyleExhibitor]}>
                {
                    !draggable ?
                        <Text style={[styles.text, { color: data.isBooked === true ? COLORS.white : COLORS.black }]}>{data.roomName}</Text>
                        :
                        <Text style={[styles.text, { color: index === selectedValue ? COLORS.white : COLORS.black }]}>{data.roomName}</Text>
                }
            </Animated.View>
        </GestureDetector>
    );
};

export default DraggableBox

const styles = StyleSheet.create({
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
    roomPriceContainer: {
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
    roomPriceTextContainer: {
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
        marginTop: 10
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
        // backgroundColor: 'transparent',
        borderBottomColor: 'gray',
        borderBottomWidth: 0.5,
        width: "100%"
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
    }
});
