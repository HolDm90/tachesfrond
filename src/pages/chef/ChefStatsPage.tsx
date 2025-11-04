// src/pages/chef/StatsPage.tsx
"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/api/axiosConfig";
import { useAppSelector } from "@/redux/hooks";

interface TeamStats {
  team_name: string;
  members_count: number;
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  in_progress_tasks: number;
}

export default function ChefStatsPage() {
  const { accessToken } = useAppSelector((state) => state.auth);
  const [stats, setStats] = useState<TeamStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/stats/team/", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        setStats(res.data);
      } catch (err: any) {
        setError(
          err.response?.data?.detail || "Impossible de récupérer les statistiques."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [accessToken]);

  if (loading) return <div>Chargement des statistiques...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!stats) return <div>Aucune donnée disponible.</div>;

  return (
    <div className="space-y-6 max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold">Statistiques de l'équipe : {stats.team_name}</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard label="Membres" value={stats.members_count} />
        <StatCard label="Tâches totales" value={stats.total_tasks} />
        <StatCard label="Tâches terminées" value={stats.completed_tasks} />
        <StatCard label="Tâches en cours" value={stats.in_progress_tasks} />
        <StatCard label="Tâches en attente" value={stats.pending_tasks} />
      </div>
    </div>
  );
}

// Composant générique pour afficher un chiffre + label
const StatCard = ({ label, value }: { label: string; value: number }) => (
  <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
    <span className="text-3xl font-bold">{value}</span>
    <span className="text-gray-500">{label}</span>
  </div>
);
