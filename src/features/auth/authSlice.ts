// src/features/auth/authSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; 
import axiosInstance from "@/api/axiosConfig";

// Récupération des tokens depuis localStorage
const access = localStorage.getItem("access");
const refresh = localStorage.getItem("refresh");

// --- Types ---
interface AuthState {
  user: any | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

// --- State initial ---
const initialState: AuthState = {
  user: null,
  accessToken: access,
  refreshToken: refresh,
  loading: false,
  error: null,
};

// --- Thunks --- //

// LOGIN
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    credentials: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosInstance.post("auth/login/", credentials);
      const { access, refresh } = res.data;

      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // Récupération infos utilisateur
      const me = await axiosInstance.get("me/", {
        headers: { Authorization: `Bearer ${access}` },
      });

      return { user: me.data, access, refresh };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.detail || "Erreur de connexion");
    }
  }
);

// REGISTER
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (
    data: { first_name: string; last_name: string; email: string; password: string; password2: string },
    { rejectWithValue }
  ) => {
    try {
      const payload = {
        email: data.email,
        password: data.password,
        password2: data.password2,
        first_name: data.first_name,
        last_name: data.last_name,
      };
      const res = await axiosInstance.post("auth/register/", payload);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur lors de l'inscription");
    }
  }
);

// LOAD USER FROM LOCALSTORAGE
export const loadUserFromLocalStorage = createAsyncThunk(
  "auth/loadUserFromLocalStorage",
  async (_, { rejectWithValue }) => {
    try {
      const access = localStorage.getItem("access");
      if (!access) throw new Error("No access token");

      const res = await axiosInstance.get("me/", {
        headers: { Authorization: `Bearer ${access}` },
      });
      return { user: res.data, access };
    } catch (err: any) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// GET PROFILE
export const getProfile = createAsyncThunk(
  "auth/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("me/");
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur profil");
    }
  }
);

// UPDATE PROFILE
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (data: { first_name?: string; last_name?: string; email?: string }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.patch("me/", data);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur mise à jour profil");
    }
  }
);

// CHANGE PASSWORD
export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (data: { old_password: string; new_password: string }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("auth/change-password/", data);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || "Erreur changement mot de passe");
    }
  }
);

// --- Slice ---
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
    },
    refreshTokenSuccess: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },
    setCredentials: (
      state,
      action: PayloadAction<{ user: any; accessToken: string; refreshToken: string }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.access;
        state.refreshToken = action.payload.refresh;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // LOAD USER
      .addCase(loadUserFromLocalStorage.fulfilled, (state, action: PayloadAction<any>) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.access;
      })
      .addCase(loadUserFromLocalStorage.rejected, (state) => {
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
      })

      // PROFILE
      .addCase(getProfile.fulfilled, (state, action: PayloadAction<any>) => {
        state.user = action.payload;
      })
      .addCase(updateProfile.fulfilled, (state, action: PayloadAction<any>) => {
        state.user = action.payload;
      });
  },
});

export const { logout, refreshTokenSuccess, setCredentials, setError } = authSlice.actions;
export default authSlice.reducer;