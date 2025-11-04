// src/features/dashboard/Dashboard.tsx
import React from "react";
import { useUserGroup } from "@/hooks/useUserGroup";
import AdminDashboard from "./AdminDashboard";
import ChefDashboard from "./ChefDashboard";
import MembreDashboard from "./MembreDashboard";


const Dashboard = () => {
  const group = useUserGroup();

  switch (group) {
    case "admin":
      return <AdminDashboard />;
    case "chef":
      return <ChefDashboard />;
    case "membre":
      return <MembreDashboard />;
    default:
      return <p>Accès refusé. Aucun groupe assigné.</p>;
  }
};

export default Dashboard;
