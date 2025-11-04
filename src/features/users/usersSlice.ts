// src/features/users/usersSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import * as userService from "@/services/userService";

interface UsersState {
  users: userService.User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
};

// Thunks
export const fetchUsers = createAsyncThunk("users/fetchUsers", async (_, { rejectWithValue }) => {
  try {
    return await userService.fetchUsers();
  } catch (err: any) {
    return rejectWithValue(err.response?.data || "Erreur lors du chargement");
  }
});

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (data: { id: number; group?: string; is_validated?: boolean }, { rejectWithValue }) => {
    try {
      return await userService.updateUser(data.id, data);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur lors de la mise à jour");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id: number, { rejectWithValue }) => {
    try {
      await userService.deleteUser(id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur lors de la suppression");
    }
  }
);

export const createUser = createAsyncThunk(
  "users/createUser",
  async (data: Partial<userService.User> & { password: string }, { rejectWithValue }) => {
    try {
      return await userService.createUser(data);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur lors de la création");
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchUsers
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<userService.User[]>) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // updateUser
      .addCase(updateUser.fulfilled, (state, action: PayloadAction<userService.User>) => {
        const index = state.users.findIndex((u) => u.id === action.payload.id);
        if (index !== -1) state.users[index] = action.payload;
      })
      // deleteUser
      .addCase(deleteUser.fulfilled, (state, action: PayloadAction<number>) => {
        state.users = state.users.filter((u) => u.id !== action.payload);
      })
      // createUser
      .addCase(createUser.fulfilled, (state, action: PayloadAction<userService.User>) => {
        state.users.unshift(action.payload);
      });
  },
});

export default usersSlice.reducer;
