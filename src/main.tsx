import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/store";
import AppRoutes from "@/routes/AppRoutes";
import { AppToaster } from "@/components/ui/sonner";
import { BrowserRouter } from "react-router-dom"; // 👈 important
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>  {/* 👈 ajoute ce wrapper */}
        <AppRoutes />
        <AppToaster /> {/* Composant global pour les notifications */}
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
