// src/components/layout/Sidebar.tsx
"use client";

import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store"; // <- assure-toi que RootState est exporté dans store.ts
import { cn } from "@/lib/utils";
import { ClipboardList, Users, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/redux/hooks";
import { logout } from "@/features/auth/authSlice";

export default function Sidebar() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);

  const links = [
    { to: "/tasks", label: "Tâches", icon: ClipboardList, roles: ["Admin", "Chef d’équipe", "Membre"] },
    { to: "/teams", label: "Équipes", icon: Users, roles: ["Chef d’équipe"] },
    { to: "/users", label: "Utilisateurs", icon: Users, roles: ["Admin"] },
  ];

  return (
    <div className="w-64 h-screen border-r bg-white dark:bg-gray-900 p-4 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold mb-6">🚀 Dashboard</h1>
        <nav className="space-y-2">
          {links
            .filter(link =>
              !link.roles || link.roles.some(role => user?.groups?.includes(role))
            )
            .map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={cn(
                  "flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700",
                  location.pathname === to ? "bg-gray-200 dark:bg-gray-700 font-semibold" : ""
                )}
              >
                <Icon size={18} />
                <span>{label}</span>
              </Link>
            ))}
        </nav>
      </div>

      <Button
        variant="destructive"
        className="w-full mt-6"
        onClick={() => dispatch(logout())}
      >
        <LogOut size={18} className="mr-2" /> Déconnexion
      </Button>
    </div>
  );
}
