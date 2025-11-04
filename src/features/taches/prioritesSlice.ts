// src/features/taches/prioritesSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; 
import * as tacheService from "@/services/tacheService";

export const fetchPriorites = createAsyncThunk(
  "priorites/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await tacheService.fetchPriorites();
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur récupération priorités");
    }
  }
);

interface PrioritesState {
  priorites: tacheService.Priorite[];
  loading: boolean;
  error: string | null;
}

const initialState: PrioritesState = {
  priorites: [],
  loading: false,
  error: null,
};

const prioritesSlice = createSlice({
  name: "priorites",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchPriorites.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      fetchPriorites.fulfilled,
      (state, action: PayloadAction<tacheService.Priorite[]>) => {
        state.loading = false;
        state.priorites = action.payload;
      }
    );
    builder.addCase(fetchPriorites.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export default prioritesSlice.reducer;
