import axios from "axios";
// const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

export const fetchLocations = async (location) => {
    const url = `https://photon.komoot.io/api/?q=${location}`
    const response = await axios.get(url)
  return response.data.features
}
