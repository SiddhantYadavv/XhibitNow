import express from "express"
import { createTicketBooking, createEventBooking, getAllBookingsByBookerId } from "../controllers/booking.controller.js"
import { body, query } from "express-validator"

const router = express.Router()


router.route("/createTicketBooking").post([
    body('razorpay_order_id').optional({values:"null"}).isString().withMessage('razorpay_order_id is required').isString().withMessage('razorpay_order_id must be a string'),
    body('razorpay_payment_id').optional({values:"null"}).isString().withMessage('razorpay_payment_id is required').isString().withMessage('razorpay_payment_id must be a string'),
    body('razorpay_signature').optional({values:"null"}).isString().withMessage('razorpay_signature is required').isString().withMessage('razorpay_signature must be a string'),
    body("userType").isIn(["user", "company"]).withMessage("Invalid user type"),
    body("userId").isMongoId().withMessage("Invalid user"),
    body("eventId").isMongoId().withMessage("Invalid event")
], createTicketBooking)

router.route("/createEventBooking").post([
    body('razorpay_order_id').notEmpty().withMessage('razorpay_order_id is required').isString().withMessage('razorpay_order_id must be a string'),
    body('razorpay_payment_id').notEmpty().withMessage('razorpay_payment_id is required').isString().withMessage('razorpay_payment_id must be a string'),
    body('razorpay_signature').notEmpty().withMessage('razorpay_signature is required').isString().withMessage('razorpay_signature must be a string'),
    body("userType").isIn(["company"]).withMessage("Invalid user type"),
    body("userId").isMongoId().withMessage("Invalid user"),
    body("eventId").isMongoId().withMessage("Invalid event")
], createEventBooking)

router.route("/getAllBookings").get([
    query("userId").isMongoId().withMessage("Invalid user ID")
],
    getAllBookingsByBookerId
)

export { router as bookingRouter }