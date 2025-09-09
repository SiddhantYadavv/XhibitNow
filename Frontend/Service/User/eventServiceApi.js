import axios from "axios";
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

export const fetchEvents = async (userId) => {
  const url = `${baseUrl}/event/getAllEvent?page=0&limit=2`
  const response = await axios.get(url)
  return response.data.data.events
}
