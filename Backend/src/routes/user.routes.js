import express from "express"
import { requestOTP, loginUser, registerUser, resetPassword } from "../controllers/user.controller.js"
import {body} from "express-validator"

const router = express.Router()

router.route("/registerUser").post([
    body("firstName").isLength({min:3}).withMessage("First Name must be at least 3 characters long"),
    body("lastName").isLength({min:3}).withMessage("Last Name must be at least 3 characters long"),
    body("email").isEmail().withMessage("Invalid Email").normalizeEmail(),
    body("password").isLength({min:8}).withMessage("Password must be atleast 8 characters long")
],registerUser)

router.route("/loginUser").post([
        body("email").isEmail().withMessage("Invalid Email").normalizeEmail(),
        body("password").isLength({min:8}).withMessage("Password must be atleast 8 characters long")
    ],loginUser)

router.route("/requestOTP").post([
    body("email").isEmail().withMessage("Invalid Email").normalizeEmail()
],requestOTP)

router.route("/resetPassword").post([
    body("email").isEmail().withMessage("Invalid Email").normalizeEmail(),
    body("otp").isLength({min:6,max:6}).withMessage("OTP must be 6 digits"),
    body("newPassword").isLength({min:8}).withMessage("Password must be atleast 8 characters long")
],resetPassword)

export {router as userRouter}