import axios from "axios";
import store from "@/store/store";
import { logout, refreshTokenSuccess } from "@/features/auth/authSlice";

const API_URL = "http://127.0.0.1:8000/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Ajouter automatiquement le token à chaque requête
axiosInstance.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) {
    config.headers!["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// Gestion des erreurs 401 et refresh token
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const state = store.getState();

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      state.auth.refreshToken
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = state.auth.refreshToken;
        const res = await axios.post(`${API_URL}/auth/refresh/`, { refresh: refreshToken });

        const newAccess = res.data.access;

        // Mettre à jour Redux
        store.dispatch(refreshTokenSuccess(newAccess));

        // Mettre aussi à jour le localStorage ✅
        localStorage.setItem("access", newAccess);

        // Réessayer la requête originale avec le nouveau token
        originalRequest.headers["Authorization"] = `Bearer ${newAccess}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Si refresh échoue (ex: refresh expiré), déconnecter
        store.dispatch(logout());
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
