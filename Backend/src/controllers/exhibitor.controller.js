import { validationResult } from "express-validator";
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/apiResponse.js";
import { exhibitorModel } from "../models/exhibitor.model.js";
import { eventModel } from "../models/event.model.js";
import { spaceModel } from "../models/space.model.js";
import {verifyPaymentSignature} from "../services/RazorPayService.js"

const bookExhibitorRoom = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, roomId, eventId, createdBy } = req.body;

    const event = await eventModel.findById(eventId);
    if (!event) {
        return res.status(404).json(new ApiResponse(404, null, "Event not found"));
    }
    const populatedData = await event.populate("space");
    const roomData = populatedData.space.roomList.find(space => space._id.toString() === roomId);
    if (roomData.isBooked) {
        return res.status(400).json(new ApiResponse(400, null, "Room is already booked"));
    }
    const isVerified = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (isVerified) {
        await spaceModel.findByIdAndUpdate(populatedData.space._id,
            { $set: { "roomList.$[elem].isBooked": true, "roomList.$[elem].bookedByExhibitor": createdBy } },
            { arrayFilters: [{ "elem._id": roomId }], new: true }
        );
        const exhibitor = await exhibitorModel.create({
            roomId,
            eventId,
            createdBy
        })
        res.status(200).json(new ApiResponse(200, exhibitor, "Exhibitor room booked successfully"))
    } else {
       res.status(400).json(new ApiResponse(400, null, "Payment verification failed"))
    }
})

const getAllExhibitorRoomsByUserId = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }

    const { userId } = req.query;
    //populate the event and space inside the event
    const exhibitorRooms = await exhibitorModel.find({ createdBy: userId })
        .populate({
            path: 'eventId',
            populate: {
                path: 'space',
                model: 'space'
            }
        }).sort({ _id: -1 })
    // if (exhibitorRooms.length === 0) {
    //     return res.status(404).json(new ApiResponse(404, null, "No exhibitor rooms found for this user"));
    // }

    res.status(200).json(new ApiResponse(200, exhibitorRooms, "Exhibitor rooms fetched successfully"));
})


export { bookExhibitorRoom, getAllExhibitorRoomsByUserId }