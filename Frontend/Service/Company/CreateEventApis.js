import axios from "axios";
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

export const fetchSpaces = async (location) => {
    const response = await axios.get(`${baseUrl}/space/getAllSpaces`, {
        params: {
            page: 0,
            limit: 20
        }
    });
    return response.data.data.space
}

export const createEventApiFunction = async (data) => {
    // console.log(data)
    const response = await axios.post(`${baseUrl}/event/createEvent`, data);
    return response
}