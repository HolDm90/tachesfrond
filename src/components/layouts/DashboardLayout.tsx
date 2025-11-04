// src/layouts/DashboardLayout.tsx
//import { ReactNode } from "react";
import { NavLink, Outlet } from "react-router-dom";
//import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DashboardLayoutProps {
  title: string;
  links: { name: string; to: string }[];
}

export default function DashboardLayout({ title, links }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-6">{title}</h2>
        <nav className="flex flex-col space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${
                  isActive ? "bg-gray-200 dark:bg-gray-700 font-semibold" : ""
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto">
          <Button variant="outline" onClick={() => console.log("Logout logic ici")}>
            Déconnexion
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
