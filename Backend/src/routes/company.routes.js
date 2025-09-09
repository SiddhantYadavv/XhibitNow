import express from "express"
import { loginCompany, registerCompany, requestOTP, resetPassword } from "../controllers/company.controller.js"
import {body} from "express-validator"

const router = express.Router()

router.route("/registerCompany").post([
    body("companyName").isLength({min:3}).withMessage("Company Name must be at least 3 characters long"),
    body("email").isEmail().withMessage("Invalid Email").normalizeEmail(),
    body("password").isLength({min:8}).withMessage("Password must be atleast 8 characters long")
],registerCompany)

router.route("/loginCompany").post([
        body("email").isEmail().withMessage("Invalid Email").normalizeEmail(),
        body("password").isLength({min:8}).withMessage("Password must be atleast 8 characters long")
    ],loginCompany)

router.route("/requestOTP").post([
    body("email").isEmail().withMessage("Invalid Email").normalizeEmail()
],requestOTP)

router.route("/resetPassword").post([
    body("email").isEmail().withMessage("Invalid Email").normalizeEmail(),
    body("otp").isLength({min:6,max:6}).withMessage("OTP must be 6 digits"),
    body("newPassword").isLength({min:8}).withMessage("Password must be atleast 8 characters long")
],resetPassword)

export {router as companyRouter}