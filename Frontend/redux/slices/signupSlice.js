import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "sonner-native";
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL

const showToastSuccess = (text) => {
  toast.success(text)
}
const showToastFail = (text) => {
  toast.error(text)
}

const initialState = {
  userDetails: null,
  loading: false,
  error: "",
};

export const CreateUser = createAsyncThunk(
  "user/createCandidate",
  async (user) => {
    try {
      const response = await axios.post(`${baseUrl}/auth/signup`, user);
      // showToastSuccess(response.data.status.message)
      alert(response?.data?.msg)
      return response.data;
    } catch (err) {
      alert( err.response.data.msg);
      // toast.error(err.response.data.status.message);
      // showToastFail(err.response.data.status.message)
    }
  }
);

const UserSignUp = createSlice({
  name: "UserSignUp",
  initialState,
  reducers: {
    userLogout: (state) => {
      state.userDetails = null;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(CreateUser.fulfilled, (state, action) => {
      state.userDetails = action.payload;
      state.loading = false;
      state.error = false;
      // localStorage.setItem("token", action.payload.token);
      // localStorage.setItem("user", JSON.stringify(action.payload.data));
      // localStorage.setItem("userName", action.payload.data.name);
      // localStorage.setItem("email", action.payload.data.email);
      // toast.success(action.payload.status.message);
      console.log("Success")

      // showToastSuccess()

    });

    builder.addCase(CreateUser.pending, (state, action) => {
      state.userDetails = null;
      state.loading = true;
      state.error = false;
      console.log("Pending")

    });
    builder.addCase(CreateUser.rejected, (state, action) => {
      // console.log("eror recieved ",action);
      
      state.error = action?.payload;
      state.userDetails = null;
      state.loading = false;
      // toast.error("error recieved");
      console.log("Rejected")

    });
  },
});

export const { userLogout } = UserSignUp.actions;
export default UserSignUp.reducer;