import { validationResult } from "express-validator";
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/apiResponse.js";
import { spaceModel } from "../models/space.model.js";
import { getCoordinatesFromAddress, getSpacesInRadius } from "../services/LocationService.js";


const createSpace = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"));
    }

    const { location } = req.body;
    const coordinates = await getCoordinatesFromAddress(location);

    if (coordinates.statusCode === 404) {
        return res.status(404).json(new ApiResponse(404, null, "No coordinates found for this address"));
    }

    req.body.coordinates = {
        longitude: coordinates.longitude,
        latitude: coordinates.latitude
    };

    const response = await spaceModel.create(req.body);
    const populated = await spaceModel.findById(response._id).populate("createdBy");

    res.status(200).json(new ApiResponse(200, populated, "Space created"));
});


const getAllSpace = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"));
    }

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { longitude, latitude, radius } = req.query;

    let allSpaces = [];
    let totalEvents = 0;

    if (longitude && latitude) {
        // 🔍 Get spaces within radius using the service
        allSpaces = await getSpacesInRadius(
            parseFloat(longitude),
            parseFloat(latitude),
            parseFloat(radius) || 5
        );
    } else {
        // 📦 Get all spaces from DB
        allSpaces = await spaceModel.find().where('bookedBy').equals(null).sort({ createdAt: -1 });

    }

    totalEvents = allSpaces.length;
    const paginatedSpaces = allSpaces.slice(skip, skip + limit);

    res.status(200).json(
        new ApiResponse(200, {
            totalEvents,
            page,
            limit,
            totalPages: Math.ceil(totalEvents / limit),
            space: paginatedSpaces
        }, "Spaces fetched successfully")
    );
});

const getSpaceById = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { id } = req.query
    const response = await spaceModel.findById(id)
    // .populate("space").populate("createdBy")
    res.status(200).json(new ApiResponse(200, response, "Data fetched successfully"))

})


const getAllSpaceByUserId = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }

    const { userId } = req.query;
    //populate the event and space inside the event
    const spaces = await spaceModel.find({ createdBy: userId }).sort({ _id: -1 })
    // if (spaces.length === 0) {
    //     return res.status(404).json(new ApiResponse(404, null, "No spaces found for this user"));
    // }

    res.status(200).json(new ApiResponse(200, spaces, "Spaces fetched successfully"));
})

export { createSpace, getAllSpace,getSpaceById,getAllSpaceByUserId }