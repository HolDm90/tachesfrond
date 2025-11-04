import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "@/routes/ProtectedRoute";
import AdminLayout from "@/components/layouts/AdminLayout";
import ChefLayout from "@/components/layouts/ChefLayout";
import MemberLayout from "@/components/layouts/MembreLayout";

// Pages simples
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";

// Dashboards
import AdminDashboard from "@/pages/admin/AdminDashboard";
import UsersPage from "@/pages/admin/UsersPage";
import AdminTeamsPage from "@/pages/admin/AdminTeamsPage";
import AdminTasksPage from "@/pages/admin/AdminTasksPage";
import StatsPage from "@/pages/admin/AdminStatsPage";
import SettingsPage from "@/pages/admin/SettingsPage";

import ChefDashboard from "@/pages/chef/ChefDashboard";
import TeamPage from "@/pages/chef/TeamPage";
import ChefTasksPage from "@/pages/chef/ChefTasksPage";
import CommentsPage from "@/pages/chef/CommentsPage";
import ChefStatsPage from "@/pages/chef/ChefStatsPage";

import MemberDashboard from "@/pages/member/MemberDashboard";
import MemberTasksPage from "@/pages/member/MemberTasksPage";
import MemberCommentsPage from "@/pages/member/MemberCommentsPage";

// ✅ Nouveau chemin unique pour le profil
import ProfilePage from "@/pages/profile/ProfilePage";
import HomePage from "@/pages/HomePage";
import UnauthorizedPage from "@/pages/UnauthorizedPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Auth */}
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register" element={<RegisterPage />} />

      {/* Admin Routes */}
      <Route element={<ProtectedRoute  groups={["admin"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="teams" element={<AdminTeamsPage />} />
          <Route path="tasks" element={<AdminTasksPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Chef Routes */}
      <Route element={<ProtectedRoute  groups={["chef"]} />}>
        <Route path="/chef" element={<ChefLayout />}>
          <Route index element={<ChefDashboard />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="tasks" element={<ChefTasksPage />} />
          <Route path="comments" element={<CommentsPage />} />
          <Route path="stats" element={<ChefStatsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Member Routes */}
      <Route element={<ProtectedRoute groups={["membre"]} />}>
        <Route path="/member" element={<MemberLayout />}>
          <Route index element={<MemberDashboard />} />
          <Route path="tasks" element={<MemberTasksPage />} />
          <Route path="comments" element={<MemberCommentsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="/unauthorized" element={<UnauthorizedPage />} />
    </Routes>
  );
}
