import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { toast } from "sonner-native";
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL_WITH_IP

const showToastSuccess = (text) => {
  toast.success(text)
}
const showToastFail = (text) => {
  toast.error(text)
}

const initialState = {
  loginDetails: null,
  loading: false,
  error: "",
};

export const loginUser = createAsyncThunk(
  "user/loginCandidate",
  async (user) => {
    try {
      const response = await axios.post(`${baseUrl}/user/loginUser`, user);
      // showToastSuccess(response.data.status.message)
      // alert(response?.data?.msg)
      return response.data;
    } catch (err) {
      showToastFail(err.response.data.message || "Login failed, please try again.")
      throw err
    }
  }
)

export const companyLogin = createAsyncThunk(
  "company/loginCompany",
  async (company) => {
    try {
      const response = await axios.post(`${baseUrl}/company/loginCompany`, company);
      return response.data;
    } catch (err) {
      showToastFail(err.response.data.message || "Login failed, please try again.")
      throw err
    }
  }
);

const UserLogIn = createSlice({
  name: "UserLogIn",
  initialState,
  reducers: {
    userLogout: (state) => {
      state.loginDetails = null;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loginDetails = action.payload;
      state.loading = false;
      state.error = false;

      (async () => {
        await AsyncStorage.setItem('token', action.payload.data.token)
        await AsyncStorage.setItem('userId', action.payload.data.userId)
      })()
      console.log("Success")
      // showToastSuccess()

    });

    builder.addCase(loginUser.pending, (state, action) => {
      state.loginDetails = null;
      state.loading = true;
      state.error = false;
      console.log("Pending")

    });
    builder.addCase(loginUser.rejected, (state, action) => {
      // console.log("eror recieved ",action);
      state.error = action?.payload;
      state.loginDetails = null;
      state.loading = false;
      // showToastFail(action.error.message);
      console.log("REJECTED user-login")

    });
    // -----------------------------FOR COMPANY LOGIN--------------------------------
    builder.addCase(companyLogin.fulfilled, (state, action) => {
      state.loginDetails = action.payload;
      state.loading = false;
      state.error = false;

      (async () => {
        await AsyncStorage.setItem('token', action.payload.data.token)
        await AsyncStorage.setItem('userId', action.payload.data.userId)

      })()
      console.log("Success")
    });

    builder.addCase(companyLogin.pending, (state, action) => {
      state.loginDetails = null;
      state.loading = true;
      state.error = false;
      console.log("Pending")
    });
    builder.addCase(companyLogin.rejected, (state, action) => {
      state.error = action?.payload;
      state.loginDetails = null;
      state.loading = false;
      // showToastFail(action.error.message);
      console.log("REJECTED user-login")
    });
  },
});

export const { userLogout } = UserLogIn.actions;
export default UserLogIn.reducer;