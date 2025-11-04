/* import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "@/api/axiosConfig";





// Async Thunk pour l'inscription
export const register = createAsyncThunk(
  "auth/register",
  async (
    credentials: { email: string; password: string; first_name: string; last_name: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await  axios.post("auth/register/", credentials);
      // La réponse ne contient pas forcément de token, juste confirmation
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response.data);
    }
  }
);


// Async Thunks
export const login = createAsyncThunk(
  "auth/login",
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await  axios.post("auth/login/", credentials);
      const { access, refresh, user } = response.data;
      // Sauvegarder dans localStorage
      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("user", JSON.stringify(user));
      return { access, refresh, user };
    } catch (err: any) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  return {};
});

export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, { getState, rejectWithValue }) => {
    const refresh = localStorage.getItem("refreshToken");
    if (!refresh) return rejectWithValue("No refresh token found");

    try {
      const response = await  axios.post("auth/refresh/", { refresh });
      const { access } = response.data;
      localStorage.setItem("accessToken", access);
      return access;
    } catch (err: any) {
      return rejectWithValue(err.response.data);
    }
  }
);

// Slice
interface AuthState {
  user: any | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem("user") || "null"),
  accessToken: localStorage.getItem("accessToken"),
  refreshToken: localStorage.getItem("refreshToken"),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {


    // Dans extraReducers
builder.addCase(register.pending, (state) => {
  state.loading = true;
  state.error = null;
});
builder.addCase(register.fulfilled, (state, action: PayloadAction<any>) => {
  state.loading = false;
  // On peut stocker un message de confirmation si nécessaire
});
builder.addCase(register.rejected, (state, action: PayloadAction<any>) => {
  state.loading = false;
  state.error = action.payload?.detail || "Erreur registration";
});

    // LOGIN
    builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(login.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.user = action.payload.user;
      state.accessToken = action.payload.access;
      state.refreshToken = action.payload.refresh;
    });
    builder.addCase(login.rejected, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.error = action.payload?.detail || "Erreur login";
    });

    // LOGOUT
    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
    });

    // REFRESH TOKEN
    builder.addCase(refreshToken.fulfilled, (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    });
  },
});

export default authSlice.reducer;

 */