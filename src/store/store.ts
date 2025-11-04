// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/authSlice";
import usersReducer from "@/features/users/usersSlice";
import teamReducer from "@/features/team/teamsSlice";
import tacheReducer from "@/features/taches/tacheSlice";
import prioritesReducer from "@/features/taches/prioritesSlice";
import statutsReducer from "@/features/taches/statutsSlice";
import teamMembersReducer from "@/features/teamMembers/teamMembersSlice";
import commentairesReducer from "@/features/commentaires/commentairesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    teams: teamReducer,
    taches: tacheReducer,
    priorites: prioritesReducer,
    status: statutsReducer,
    teamMembers: teamMembersReducer,
    commentaires: commentairesReducer,
  },
});

// Types pour Redux
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
