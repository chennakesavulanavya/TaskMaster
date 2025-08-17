import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/axios";

const tokenKey = "tm_token";
const userKey = "tm_user";

const savedToken = localStorage.getItem(tokenKey);
const savedUser = localStorage.getItem(userKey);

export const loginThunk = createAsyncThunk("auth/login", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/login", payload);
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || "Login failed");
  }
});

export const registerThunk = createAsyncThunk("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/auth/register", payload);
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || "Register failed");
  }
});

const slice = createSlice({
  name: "auth",
  initialState: {
    token: savedToken || null,
    user: savedUser ? JSON.parse(savedUser) : null,
    loading: false,
    error: null
  },
  reducers: {
    logout: (state) => {
      state.token = null; state.user = null;
      localStorage.removeItem(tokenKey); localStorage.removeItem(userKey);
    }
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, (s)=>{ s.loading=true; s.error=null; })
      .addCase(loginThunk.fulfilled, (s, a)=>{
        s.loading=false; s.token = a.payload.token; s.user = a.payload.user;
        localStorage.setItem(tokenKey, s.token);
        localStorage.setItem(userKey, JSON.stringify(s.user));
      })
      .addCase(loginThunk.rejected, (s, a)=>{ s.loading=false; s.error=a.payload; })
      .addCase(registerThunk.pending, (s)=>{ s.loading=true; s.error=null; })
      .addCase(registerThunk.fulfilled, (s, a)=>{
        s.loading=false; s.token = a.payload.token; s.user = a.payload.user;
        localStorage.setItem(tokenKey, s.token);
        localStorage.setItem(userKey, JSON.stringify(s.user));
      })
      .addCase(registerThunk.rejected, (s, a)=>{ s.loading=false; s.error=a.payload; });
  }
});

export const { logout } = slice.actions;
export default slice.reducer;
