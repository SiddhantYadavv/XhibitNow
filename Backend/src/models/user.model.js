import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";



const userSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required:true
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

userSchema.methods.generateAuthToken = function () {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, { expiresIn: "24h" })
    return token
}

userSchema.methods.comparePasswords = async function (password) {
    const isTrue = await bcrypt.compare(password, this.password)
    return isTrue
}

userSchema.statics.hashPassword = async function (password) {
    const hashedPassword = await bcrypt.hash(password, 10)
    return hashedPassword
}

export const userModel = mongoose.model("user", userSchema)