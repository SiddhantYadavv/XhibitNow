import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiError } from "../utils/apiError.js"
import { validationResult } from "express-validator"
import { ApiResponse } from "../utils/apiResponse.js"
import { companyModel } from "../models/company.model.js"
import { sendOtpService } from "../services/SendOTP.js"


const registerCompany = asyncHandler(async (req, res) => {

    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(
            new ApiResponse(400, errors.array(), "Invaild Information, Try registering again")
        )
    }
    const { companyName, email, password } = req.body

    const existingCompany = await companyModel.findOne({ email })
    if (existingCompany) {
        return res.status(400).json(
            new ApiResponse(400, null, "User already exist with this email, try logging in")
        )
    }

    const hashedPassword = await companyModel.hashPassword(password)
    const user = await companyModel.create({ companyName, email, password: hashedPassword })
    const token = await user.generateAuthToken()

    res.status(201).json(
        new ApiResponse(201, { token }, "Company registered successfully")
    )
})

const loginCompany = asyncHandler(async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json(
            new ApiResponse(400, errors.array(), "Invalid credentials, try logging in again")
        )
    }
    const { email, password } = req.body
    const existingCompany = await companyModel.findOne({ email }).select("+password")
    if (!existingCompany) {
        return res.status(400).json(
            new ApiResponse(400, null, "Invalid Email or password ")
        )
    }
    const isPasswordSame = await existingCompany.comparePasswords(password)
    if (!isPasswordSame) {
        return res.status(400).json(
            new ApiResponse(400, null, "Invalid email or password")
        )
    }
    const token = await existingCompany.generateAuthToken()
    res.cookie("token", token)
    res.status(200).json(
        new ApiResponse(200, { token,userId:existingCompany._id }, "User logged in successfully")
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
   const response = await sendOtpService(email,"company")
    return res.status(response.statusCode).json(response);
})

const resetPassword = asyncHandler(async(req,res)=>{
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json( new ApiResponse (400,errors.array(),"Invalid payload"))
    }
    const {email,otp,newPassword} =req.body
    
    const user= await companyModel.findOne({email})

    if(!user){
        return res.status(400).json( new ApiResponse(400,null,"Company does not exist with this email"))
    }

    if( user?.otp !== otp || Date.now > user?.otpExpiry ){
        return res.status(400).json( new ApiResponse(400,null,"Invalid or expired OTP"))
    }
    const hashedPassword = await companyModel.hashPassword(newPassword)

    user.otp=null
    user.otpExpiry=null
    user.password = hashedPassword

    await user.save()

    res.status(200).json( new ApiResponse(200,null,"Password reset successful"))

})

export { registerCompany, loginCompany, requestOTP,resetPassword }