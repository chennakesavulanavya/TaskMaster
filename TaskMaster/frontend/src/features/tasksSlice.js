import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/axios";

export const fetchTasks = createAsyncThunk("tasks/fetch", async (params={}, { rejectWithValue }) => {
  try {
    const { data } = await api.get("/tasks", { params });
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || "Failed to fetch tasks");
  }
});

export const createTask = createAsyncThunk("tasks/create", async (formData, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/tasks", formData, { headers: { "Content-Type": "multipart/form-data" } });
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || "Failed to create task");
  }
});

export const updateTask = createAsyncThunk("tasks/update", async ({ id, formData }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/tasks/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || "Failed to update task");
  }
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/tasks/${id}`);
    return { id, data };
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || "Failed to delete task");
  }
});

const slice = createSlice({
  name: "tasks",
  initialState: { items: [], total: 0, page: 1, loading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTasks.pending, (s)=>{ s.loading=true; s.error=null; })
      .addCase(fetchTasks.fulfilled, (s, a)=>{
        s.loading=false; s.items=a.payload.data; s.total=a.payload.total; s.page=a.payload.page;
      })
      .addCase(fetchTasks.rejected, (s, a)=>{ s.loading=false; s.error=a.payload; })
      .addCase(createTask.fulfilled, (s, a)=>{ s.items.unshift(a.payload); s.total += 1; })
      .addCase(updateTask.fulfilled, (s, a)=>{
        const idx = s.items.findIndex(t=>t._id===a.payload._id);
        if (idx>-1) s.items[idx]=a.payload;
      })
      .addCase(deleteTask.fulfilled, (s, a)=>{
        s.items = s.items.filter(t=>t._id!==a.payload.id); s.total = Math.max(0, s.total-1);
      });
  }
});

export default slice.reducer;
