"use client";

import { FC, ReactNode } from "react";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
  role: string;
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children, role }) => {
  return (
    <div className="flex h-screen">
      <Sidebar role={role} />
      <main className="flex-1 p-6 bg-gray-50">{children}</main>
    </div>
  );
};

export default DashboardLayout;
