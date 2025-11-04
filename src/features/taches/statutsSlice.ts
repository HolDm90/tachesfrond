// src/features/taches/statutsSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; 
import * as tacheService from "@/services/tacheService";

export const fetchStatuts = createAsyncThunk(
  "statuts/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await tacheService.fetchStatuts();
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur récupération statuts");
    }
  }
);

interface StatutsState {
  statuts: tacheService.Statut[];
  loading: boolean;
  error: string | null;
}

const initialState: StatutsState = {
  statuts: [],
  loading: false,
  error: null,
};

const statutsSlice = createSlice({
  name: "statuts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchStatuts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(
      fetchStatuts.fulfilled,
      (state, action: PayloadAction<tacheService.Statut[]>) => {
        state.loading = false;
        state.statuts = action.payload;
      }
    );
    builder.addCase(fetchStatuts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export default statutsSlice.reducer;
