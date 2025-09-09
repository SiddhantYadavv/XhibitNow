import axios from "axios";
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

export const fetchSpaceById = async (id) => {
    const response = await axios.get(`${baseUrl}/space/getSpaceById`, {
        params: {id}
    });
    return response.data.data
}

export const createRoomExhibitorFunction = async (data) => {
    // console.log(data)
    const response = await axios.post(`${baseUrl}/exhibitor/bookExhibitorRoom`, data);
    return response
}