import { userModel } from "../models/user.model.js"
import nodemailer from "nodemailer"
import { ApiResponse } from "../utils/apiResponse.js";
import { companyModel } from "../models/company.model.js";

const generateOTP = () => {

    const numbers = "0123456789";
    let otp = "";

    for (let i = 0; i < 6; i++) {
        otp += numbers[Math.floor(Math.random() * numbers.length)];
    }
    return otp;
}


const sendOtpService = async (email, userType) => {
    if (!email) {
        throw new Error("Email is required")
    }
    try {
        let user;
        if (userType === "company") {
            user = await companyModel.findOne({ email });
        } else {
            user = await userModel.findOne({ email });
        }
        if (!user) {
            return new ApiResponse(400, null, "Account does not exist with this email")
        }
        const generatedOTP = generateOTP()

        user.otp = generatedOTP
        user.otpExpiry = Date.now() + 600000
        await user.save()

        const transporter = nodemailer.createTransport({
            service: "gmail",
            secure: true,
            port: 465,
            auth: {
                user: process.env.NODEMAILER_USER,
                pass: process.env.NODEMAILER_PASSWORD
            }
        });
        const receiver = {
            from: process.env.NODEMAILER_USER,
            to: email,
            subject: "Forgot Password",
            text: `This is your one-time password: ${generatedOTP}`,
            // html: `<p>This is your one-time password: <strong>${generatedOTP}</strong></p>`
        }
        transporter.sendMail(receiver);
        return new ApiResponse(200, null, "OTP sent successfully");
    } catch (error) {
        console.log("Error sending OTP:", error.message);
        throw new ApiResponse(500, null, error.message || "Internal server error");
    }
}

export { sendOtpService }