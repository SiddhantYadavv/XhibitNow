import axios from "axios";
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

export const fetchSpaceBookingData = async (userId) => {
    const response = await axios.get(`${baseUrl}/space/getAllBookings`, {params:{userId}});
    return response.data.data
}

export const fetchEventCreatedData = async (userId) => {
    const response = await axios.get(`${baseUrl}/event/getAllBookings`, {params:{userId}});
    return response.data.data
}

export const fetchExhibitorData = async (userId) => {
    const response = await axios.get(`${baseUrl}/exhibitor/getExhibitorRoomsByUserId`, {params:{userId}});
    return response.data.data
}