// src/features/taches/tacheSlice.ts
import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import * as tacheService from "@/services/tacheService";
import type { Tache } from "@/services/tacheService";

interface TacheState {
  taches: Tache[];
  loading: boolean;
  error: string | null;
}

const initialState: TacheState = {
  taches: [],
  loading: false,
  error: null,
};

// 📌 Thunks
export const loadTeamTaches = createAsyncThunk("taches/loadTeam", async () => {
  return await tacheService.fetchTaches();
});

export const addTache = createAsyncThunk("taches/add", async (data: Partial<Tache>) => {
  return await tacheService.createTache(data);
});

export const editTache = createAsyncThunk("taches/edit", async ({ id, data }: { id: number; data: Partial<Tache> }) => {
  return await tacheService.updateTache(id, data);
});

export const removeTache = createAsyncThunk("taches/remove", async (id: number) => {
  await tacheService.deleteTache(id);
  return id;
});

// 📌 Slice
const tacheSlice = createSlice({
  name: "taches",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // load
      .addCase(loadTeamTaches.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTeamTaches.fulfilled, (state, action: PayloadAction<Tache[]>) => {
        state.loading = false;
        state.taches = action.payload;
      })
      .addCase(loadTeamTaches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Erreur chargement tâches";
      })
      // add
      .addCase(addTache.fulfilled, (state, action: PayloadAction<Tache>) => {
        state.taches.push(action.payload);
      })
      // edit
      .addCase(editTache.fulfilled, (state, action: PayloadAction<Tache>) => {
        const idx = state.taches.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.taches[idx] = action.payload;
      })
      // remove
      .addCase(removeTache.fulfilled, (state, action: PayloadAction<number>) => {
        state.taches = state.taches.filter((t) => t.id !== action.payload);
      });
  },
});

export default tacheSlice.reducer;
