import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; 
import * as commentaireService from "@/services/commentaireService";

interface CommentairesState {
  commentaires: commentaireService.Commentaire[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentairesState = {
  commentaires: [],
  loading: false,
  error: null,
};

// Thunks
export const fetchCommentairesByTache = createAsyncThunk(
  "commentaires/fetchByTache",
  async (tacheId: number, { rejectWithValue }) => {
    try {
      const data = await commentaireService.fetchCommentaires(tacheId);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur récupération commentaires");
    }
  }
);

export const addCommentaireToTache = createAsyncThunk(
  "commentaires/add",
  async (
    { tacheId, contenu, parent }: { tacheId: number; contenu: string; parent?: number | null },
    { rejectWithValue }
  ) => {
    try {
      const data = await commentaireService.addCommentaire(tacheId, contenu, parent || null);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur ajout commentaire");
    }
  }
);

const commentairesSlice = createSlice({
  name: "commentaires",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentairesByTache.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCommentairesByTache.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.commentaires = action.payload;
      })
      .addCase(fetchCommentairesByTache.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addCommentaireToTache.fulfilled, (state, action: PayloadAction<any>) => {
        state.commentaires.push(action.payload);
      })
      .addCase(addCommentaireToTache.rejected, (state, action: PayloadAction<any>) => {
        state.error = action.payload;
      });
  },
});

export default commentairesSlice.reducer;
