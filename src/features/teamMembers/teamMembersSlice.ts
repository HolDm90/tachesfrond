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

interface TeamMembersState {
  members: Member[];
  loading: boolean;
  error: string | null;
}

const initialState: TeamMembersState = {
  members: [],
  loading: false,
  error: null,
};

// Ajouter un membre à une équipe
export const addMemberToTeam = createAsyncThunk(
  "teamMembers/add",
  async ({ teamId, userId }: { teamId: number; userId: number }, { rejectWithValue }) => {
    try {
      return await teamService.addMemberToTeam(teamId, userId);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur ajout membre");
    }
  }
);

// Supprimer un membre d’une équipe
export const removeMemberFromTeam = createAsyncThunk(
  "teamMembers/remove",
  async ({ teamId, userId }: { teamId: number; userId: number }, { rejectWithValue }) => {
    try {
      return await teamService.removeMemberFromTeam(teamId, userId);
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur suppression membre");
    }
  }
);

const teamMembersSlice = createSlice({
  name: "teamMembers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Ajouter un membre
    builder.addCase(addMemberToTeam.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addMemberToTeam.fulfilled, (state, action: PayloadAction<Team>) => {
      state.loading = false;
      // Remplace l'équipe existante par celle mise à jour avec le nouveau membre
      action.payload.members.forEach((m) => {
        if (!state.members.find((mem) => mem.id === m.id)) state.members.push(m);
      });
    });
    builder.addCase(addMemberToTeam.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Supprimer un membre
    builder.addCase(removeMemberFromTeam.fulfilled, (state, action: PayloadAction<Team>) => {
      // On filtre les membres qui ne sont plus dans l'équipe
      state.members = state.members.filter((m) =>
        action.payload.members.some((mem) => mem.id === m.id)
      );
    });
    builder.addCase(removeMemberFromTeam.rejected, (state, action) => {
      state.error = action.payload as string;
    });
  },
});

export default teamMembersSlice.reducer;