import express from "express"
import { createOrderController, verifyPayment } from "../controllers/payment.controller.js"
import { body } from "express-validator"

const router = express.Router()

router.post("/createOrder",
    body("amount").isInt().withMessage("Amount must be a number")
    , createOrderController)

router.post("/verifyPayment", [
    body('razorpay_order_id')
        .notEmpty()
        .withMessage('razorpay_order_id is required')
        .isString()
        .withMessage('razorpay_order_id must be a string'),

    body('razorpay_payment_id')
        .notEmpty()
        .withMessage('razorpay_payment_id is required')
        .isString()
        .withMessage('razorpay_payment_id must be a string'),

    body('razorpay_signature')
        .notEmpty()
        .withMessage('razorpay_signature is required')
        .isString()
        .withMessage('razorpay_signature must be a string')
],
    verifyPayment)

export { router as paymentRouter }