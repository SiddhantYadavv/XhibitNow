import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
// import { toast } from 'sonner-native';
const baseUrl = process.env.EXPO_PUBLIC_BASE_URL
const tempToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3YTk4NWUyZDkyYzY4OWM5YWMyMWJmNiIsIm5hbWUiOiJIYXJzaHUgQmhhdSIsImVtYWlsIjoiY29ubmVjdGhhcnNoOEBnbWFpbC5jb20iLCJpYXQiOjE3NDAzNzQwMzEsImV4cCI6MTc0MDQxNzIzMX0.zLGpNq6MzmfXktMm5poTMTH6ci5sf8R8JBTNIk85Lrw"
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

export const getProfileDetailThunk = createAsyncThunk(
  'user/getJobByJoBId',
  async (id, { rejectWithValue }) => {
    try {
      // const token = await AsyncStorage.getItem('token');
      // if (!token) {
      //   return rejectWithValue('No token found');
      // }
      const response = await axios.get(`${baseUrl}/user/getProfileDetails`, {
        headers: {
          'Content-Type': 'application/json',
            Authorization: `Bearer ${tempToken}`
        },
      });
      // console.log("======",response)

      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data.status.message);
    }
  },
);

const getProfileDetailSlice = createSlice({
  name: 'getProfileDetail',
  initialState,
  reducers: {
    getProfileDetail: (state, action) => {
      state.result = action.payload;
      state.loading = false;
      state.error = '';
      state.msg = 'Verify Done!';
    },
  },

  extraReducers: builder => {
    builder
      .addCase(getProfileDetailThunk.pending, state => {
        state.loading = true;
        state.error = '';
        state.msg = '';
        // console.log("==PENDING====")

      })
      .addCase(getProfileDetailThunk.fulfilled, (state, action) => {
        state.result = action.payload;
        state.loading = false;
        state.msg = action.payload.msg;
        // console.log("===FULLFILLED===")

      })
      .addCase(getProfileDetailThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // console.log("====REJECTED==")

      });
  },
});

export const { getProfileDetail } = getProfileDetailSlice.actions;
export default getProfileDetailSlice.reducer;