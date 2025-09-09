import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiError } from "../utils/apiError.js"
import { validationResult } from "express-validator"
import { ApiResponse } from "../utils/apiResponse.js"
import { userModel } from "../models/user.model.js"
import { sendOtpService } from "../services/SendOTP.js"


const registerUser = asyncHandler(async (req, res) => {

    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(
            new ApiResponse(400, errors.array(), "Invaild Information, Try registering again")
        )
    }
    const { firstName, lastName, email, password } = req.body

    const existingUser = await userModel.findOne({ email })
    if (existingUser) {
        return res.status(400).json(
            new ApiResponse(400, null, "User already exist with this email, try logging in")
        )
    }

    const hashedPassword = await userModel.hashPassword(password)
    const user = await userModel.create({ firstName, lastName, email, password: hashedPassword })
    const token = await user.generateAuthToken()

    res.status(201).json(
        new ApiResponse(201, { token }, "User registered successfully")
    )
})

const loginUser = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(
            new ApiResponse(400, errors.array(), "Invalid credentials, try logging in again")
        )
    }
    const { email, password } = req.body
    const existingUser = await userModel.findOne({ email }).select("+password")
    if (!existingUser) {
        return res.status(400).json(
            new ApiResponse(400, null, "Invalid Email or password ")
        )
    }
    const isPasswordSame = await existingUser.comparePasswords(password)
    if (!isPasswordSame) {
        return res.status(400).json(
            new ApiResponse(400, null, "Invalid email or password")
        )
    }
    const token = await existingUser.generateAuthToken()
    res.cookie("token", token)
    res.status(200).json(
        new ApiResponse(200, { token,userId:existingUser._id }, "User logged in successfully")
    )


})

const requestOTP = asyncHandler(async (req, res) => {
    const error = validationResult(req)
    if (!error.isEmpty()) {
        return res.status(400).json(
            new ApiResponse(400, error.array(), "Invalid email")
        )
    }
    const { email } = req.body
   const response = await sendOtpService(email)
    return res.status(response.statusCode).json(response);
})

const resetPassword = asyncHandler(async(req,res)=>{
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json( new ApiResponse (400,errors.array(),"Invalid payload"))
    }
    const {email,otp,newPassword} =req.body
    
    const user= await userModel.findOne({email})

    if(!user){
        return res.status(400).json( new ApiResponse(400,null,"User does not exist with this email"))
    }

    if( user?.otp !== otp || Date.now > user?.otpExpiry ){
        return res.status(400).json( new ApiResponse(400,null,"Invalid or expired OTP"))
    }
    const hashedPassword = await userModel.hashPassword(newPassword)

    user.otp=null
    user.otpExpiry=null
    user.password = hashedPassword

    await user.save()

    res.status(200).json( new ApiResponse(200,null,"Password reset successful"))

})

export { registerUser, loginUser, requestOTP,resetPassword }