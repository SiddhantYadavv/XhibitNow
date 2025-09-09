import { validationResult } from "express-validator";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { bookingModel } from "../models/ticketBooking.model.js";
import { verifyPaymentSignature } from "../services/RazorPayService.js"

const createTicketBooking = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userType, userId, eventId, eventType } = req.body;
    if (eventType === "Free") {
        const response = await bookingModel.create({ bookedByModel: userType, bookedBy: userId, eventId: eventId })
        return res.status(200).json(new ApiResponse(200, response, "Booking Created"))
    } else {

        const isVerified = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
        if (isVerified) {
            const response = await bookingModel.create({ bookedByModel: userType, bookedBy: userId, eventId: eventId })
            return res.status(200).json(new ApiResponse(200, response, "Booking Created"))
        } else {
            res.status(400).json(new ApiResponse(400, null, "Payment verification failed"))
        }

    }
})

const createEventBooking = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userType, userId, eventId } = req.body;
    const isVerified = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (isVerified) {
        const response = await bookingModel.create({ bookedByModel: userType, bookedBy: userId, eventId: eventId })
        return res.status(200).json(new ApiResponse(200, response, "Booking Created"))
        // res.status(200).json( new ApiResponse(200,null,"Payment verification success"))
    } else {
        res.status(400).json(new ApiResponse(400, null, "Payment verification failed"))
    }
})

const getAllBookingsByBookerId = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid input"))
    }
    const { userId } = req.query;
    const bookings = await bookingModel.find({ bookedBy: userId }).populate("eventId").populate("bookedBy").sort({ _id: -1 })
    return res.status(200).json(new ApiResponse(200, bookings, "Bookings fetched successfully"))
})

export { createTicketBooking, createEventBooking, getAllBookingsByBookerId }