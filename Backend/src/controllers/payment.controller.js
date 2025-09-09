import { validationResult } from "express-validator"
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiResponse } from "../utils/apiResponse.js"
import { createOrder, verifyPaymentSignature } from "../services/RazorPayService.js"

const createOrderController = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid amount input"))
    }
    const response = await createOrder(req.body.amount)
    return res.status(200).json(new ApiResponse(200, response, "Order created successfully"))
})

const verifyPayment = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(new ApiResponse(400, errors.array(), "Invalid inputs"))
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const isVerified = verifyPaymentSignature(razorpay_order_id,razorpay_payment_id,razorpay_signature);
    if (isVerified) {
        res.status(200).json( new ApiResponse(200,null,"Payment verification success"))
    } else {
        res.status(400).json( new ApiResponse(400,null,"Payment verification failed"))
    }
})

export { createOrderController, verifyPayment }