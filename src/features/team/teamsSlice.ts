import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; 
import * as teamService from "@/services/teamService";

export interface Member {
  id: number;
  email: string;
}

export interface Team {
  id: number;
  nom: string;
  members: Member[];
}

interface TeamsState {
  teams: Team[];
  loading: boolean;
  error: string | null;
}

const initialState: TeamsState = {
  teams: [],
  loading: false,
  error: null,
};

// -------------------- Thunks -------------------- //

// Récupérer toutes les équipes
export const fetchTeams = createAsyncThunk(
  "teams/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await teamService.fetchTeams();
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur récupération équipes");
    }
  }
);

// Créer une équipe
export const createTeam = createAsyncThunk(
  "teams/create",
  async (nom: string, { rejectWithValue }) => {
    try {
      return await teamService.createTeam({ nom });
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur création équipe");
    }
  }
);

// Ajouter un membre
export const addMemberToTeam = createAsyncThunk(
  "teams/addMember",
  async ({ teamId, userId }: { teamId: number; userId: number }, { rejectWithValue }) => {
    try {
      return await teamService.addMemberToTeam(teamId, userId);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur ajout membre");
    }
  }
);

// Retirer un membre
export const removeMemberFromTeam = createAsyncThunk(
  "teams/removeMember",
  async ({ teamId, userId }: { teamId: number; userId: number }, { rejectWithValue }) => {
    try {
      return await teamService.removeMemberFromTeam(teamId, userId);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur suppression membre");
    }
  }
);

// Mettre à jour une équipe
export const updateTeam = createAsyncThunk(
  "teams/update",
  async ({ teamId, data }: { teamId: number; data: Partial<Team> }, { rejectWithValue }) => {
    try {
      return await teamService.updateTeam(teamId, data);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur mise à jour équipe");
    }
  }
);

// Supprimer une équipe
export const deleteTeam = createAsyncThunk(
  "teams/delete",
  async (teamId: number, { rejectWithValue }) => {
    try {
      await teamService.deleteTeam(teamId);
      return teamId;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur suppression équipe");
    }
  }
);

// -------------------- Slice -------------------- //

const teamsSlice = createSlice({
  name: "teams",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Fetch teams
    builder.addCase(fetchTeams.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(fetchTeams.fulfilled, (state, action: PayloadAction<Team[]>) => { state.loading = false; state.teams = action.payload; });
    builder.addCase(fetchTeams.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    // Create team
    builder.addCase(createTeam.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(createTeam.fulfilled, (state, action: PayloadAction<Team>) => { state.loading = false; state.teams.push(action.payload); });
    builder.addCase(createTeam.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    // Add member
    builder.addCase(addMemberToTeam.fulfilled, (state, action: PayloadAction<Team>) => {
      const index = state.teams.findIndex(t => t.id === action.payload.id);
      if (index !== -1) state.teams[index] = action.payload;
    });

    // Remove member
    builder.addCase(removeMemberFromTeam.fulfilled, (state, action: PayloadAction<Team>) => {
      const index = state.teams.findIndex(t => t.id === action.payload.id);
      if (index !== -1) state.teams[index] = action.payload;
    });

    // Update team
    builder.addCase(updateTeam.fulfilled, (state, action: PayloadAction<Team>) => {
      const index = state.teams.findIndex(t => t.id === action.payload.id);
      if (index !== -1) state.teams[index] = action.payload;
    });

    // Delete team
    builder.addCase(deleteTeam.fulfilled, (state, action: PayloadAction<number>) => {
      state.teams = state.teams.filter(t => t.id !== action.payload);
    });
  },
});

export default teamsSlice.reducer;
