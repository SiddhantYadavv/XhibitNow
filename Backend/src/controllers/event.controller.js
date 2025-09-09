import { validationResult } from "express-validator";
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/apiResponse.js";
import { eventModel } from "../models/event.model.js";
import { spaceModel } from "../models/space.model.js";
import { bookingModel } from "../models/ticketBooking.model.js";
import { verifyPaymentSignature } from "../services/RazorPayService.js";


const createEvent = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, space, createdBy } = req.body;
    const isVerified = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (isVerified) {
        await spaceModel.findByIdAndUpdate(space, { bookedBy: createdBy })
        const response = await eventModel.create(req.body)
        res.status(200).json(new ApiResponse(200, response, "Event created"))
    }
    else {
        res.status(400).json(new ApiResponse(400, null, "Payment verification failed"))
    }

})

const getAllEvent = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid page or limit"))
    }
    const { userId } = req.query;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const totalEvents = await eventModel.countDocuments();

    let events = await eventModel.find()
        .skip(skip)
        .limit(limit)
        .sort({ _id: -1 }).populate("space")

    res.status(200).json(
        new ApiResponse(200, {
            totalEvents, 
            page,
            limit,
            totalPages: Math.ceil(totalEvents / limit),
            events
        }, "Events fetched successfully")
    );
})

const getEventById = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { eventId, userId } = req.query

    const currentBookings = await bookingModel.find({ bookedBy: userId })
    const bookedEventIds = currentBookings.filter(booking => booking.eventId.toString() === eventId);

    if (bookedEventIds.length > 0) {
        let response = await eventModel.findById(eventId).populate("space").populate("createdBy")
        const eventData = response.toObject();
        eventData.bookedEvent = true;
        res.status(200).json(new ApiResponse(200, eventData, "Data fetched successfully"))
    } else {
        let response = await eventModel.findById(eventId).populate("space").populate("createdBy");
        res.status(200).json(new ApiResponse(200, response, "Data fetched successfully"));
    }

})

const getAllEventsByUserId = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }

    const { userId } = req.query;
    //populate the event and space inside the event
    const events = await eventModel.find({ createdBy: userId }).populate("space").sort({ _id: -1 })
    // if (events.length === 0) {
    //     return res.status(404).json(new ApiResponse(404, null, "No Events found for this user"));
    // }

    res.status(200).json(new ApiResponse(200, events, "Events fetched successfully"));
})

export { createEvent, getAllEvent, getEventById, getAllEventsByUserId }