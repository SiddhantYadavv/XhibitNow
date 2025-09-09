// import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
// import { toast } from 'sonner-native';

const baseUrl = process.env.EXPO_PUBLIC_BASE_URL

// const showToastSuccess = (text) => {
//   toast.success(text)
// };
// const showToastFail = (text) => {
//   toast.error(text)
// };

const initialState = {
  result: null,
  loading: false,
  error: '',
  msg: '',
};

export const resendOtpThunk = createAsyncThunk(
  'user/getJobByJoBId',
  async (email, { rejectWithValue }) => {
    try {
     
      const response = await axios.post(`${baseUrl}/auth/resend-otp`,email, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      // console.log("======",response)

      return response.data;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.msg);
    }
  },
);

const resendOtpSlice = createSlice({
  name: 'resendOtp',
  initialState,
//   reducers: {
//     resendOtpReducer: (state, action) => {
//       state.result = action.payload;
//       state.loading = false;
//       state.error = '';
//       state.msg = 'Verify Done!';
//     },
//   },

  extraReducers: builder => {
    builder
      .addCase(resendOtpThunk.pending, state => {
        state.loading = true;
        state.error = '';
        state.msg = '';
        // console.log("==PENDING====")

      })
      .addCase(resendOtpThunk.fulfilled, (state, action) => {
        state.result = action.payload;
        state.loading = false;
        state.msg = action.payload.msg;
        // console.log("===FULLFILLED===")

      })
      .addCase(resendOtpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        // console.log("REJECTED",action?.payload)

      });
  },
});

// export const { resendOtp } = resendOtpSlice.actions;
export default resendOtpSlice.reducer;