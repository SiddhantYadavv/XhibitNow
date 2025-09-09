import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";



const companySchema = new mongoose.Schema({

    companyName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    contactNumber: {
        type: Number
    },
     otp:{
        type:Number
    },
    otpExpiry:{
        type:Date
    }
})

companySchema.methods.generateAuthToken = function () {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, { expiresIn: "24h" })
    return token
}

companySchema.methods.comparePasswords = async function (password) {
    const isTrue = await bcrypt.compare(password, this.password)
    return isTrue
}

companySchema.statics.hashPassword = async function (password) {
    const hashedPassword = await bcrypt.hash(password, 10)
    return hashedPassword
}

export const companyModel = mongoose.model("company", companySchema)