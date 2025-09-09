import { spaceModel } from "../models/space.model.js";
import { ApiResponse } from "../utils/apiResponse.js";
import axios from "axios";


export const getCoordinatesFromAddress = async (address) => {
    if (!address) {
        throw new Error("Address is required");
    }

    try {
        const response = await axios.get(
            `https://nominatim.openstreetmap.org/search`,
            {
                params: {
                    q: address,
                    format: "json",
                    addressdetails: 1,
                    limit: 1
                }
            }
        );

        if (response.data.length === 0) {
            return new ApiResponse(404, null, "No coordinates found for this address");
        }

        const { lat, lon } = response.data[0];
        return { latitude: lat, longitude: lon }
    } catch (error) {
        console.error("Error fetching coordinates:", error.message);
        throw new ApiResponse(500, null, error.message || "Internal server error");
    }
}

export const getSpacesInRadius = async (lng, lat, radiusInKm = 5) => {
  try {
    const radiusInRadians = radiusInKm / 6371; // Earth’s radius in km
    
    const spaces = await spaceModel.find({
      coordinates: {
        $geoWithin: {
          $centerSphere: [[lng, lat], radiusInRadians]
        }
      }
    }).where('bookedBy').equals(null).sort({ createdAt: -1 });
    

    return spaces;
  } catch (error) {
    throw new ApiResponse(500, null, error.message || "Internal server error");
  }
}