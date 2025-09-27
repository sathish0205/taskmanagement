import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

// Thunks
export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const { data } = await api.get("/tasks");
  return data;
});

export const addTask = createAsyncThunk("tasks/add", async (title) => {  
  const { data } = await api.post("/tasks", { title });
  // Return full task including id from backend
  return data;
});

export const updateTask = createAsyncThunk("tasks/update", async ({ id, status }) => {
  const { data } = await api.put(`/tasks/${id}`, { status });
  return data; // should return updated task { id, title, status }
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id) => {
  await api.delete(`/tasks/${id}`);
  return id;
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => { state.loading = true; })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTasks.rejected, (state) => { state.loading = false; })

      // Add task
      .addCase(addTask.fulfilled, (state, action) => {
        state.list.push(action.payload); // push task returned from backend
      })

      // Update task
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.list.findIndex(x => x.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })

      // Delete task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.list = state.list.filter(x => x.id !== action.payload);
      });
  },
});

export default tasksSlice.reducer;
