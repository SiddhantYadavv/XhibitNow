import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "./slices/loginSlice";
import signupSlice from "./slices/signupSlice"
import getProfileDetailsSlice from "./slices/getProfileDetailsSlice";
import forgotPasswordSlice from "./slices/forgotPasswordSlice";
import otpVerify from "./slices/otpVerifySlice"
import resendOtpSlice from "./slices/resendOtpSlice";

const store = configureStore({
    reducer: {
        loginSlice:loginSlice,
        signupSlice:signupSlice,
        getProfileDetailsSlice:getProfileDetailsSlice,
        forgotPasswordSlice:forgotPasswordSlice,
        otpVerify:otpVerify,
        resendOtpSlice:resendOtpSlice,
        
    },
});

export default store;