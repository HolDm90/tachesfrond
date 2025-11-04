"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { fetchStatsDetail } from "@/services/statsService";
import type { AdminStatsDetail } from "@/services/statsService";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Bar } from "recharts";

const COLORS = ["#4ade80", "#facc15", "#f87171", "#60a5fa", "#a78bfa"];

export default function AdminStatsPage() {
  const [stats, setStats] = useState<AdminStatsDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        console.log("🔄 Chargement des statistiques...");
        const data = await fetchStatsDetail();
        console.log("📊 Données reçues:", data);
        setStats(data);
        setError(null);
      } catch (err) {
        console.error("❌ Erreur lors du chargement des stats:", err);
        setError("Impossible de charger les statistiques");
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  if (loading) return <p className="text-center p-8">Chargement des statistiques...</p>;
  if (error) return <p className="text-center p-8 text-red-500">{error}</p>;
  if (!stats) return <p className="text-center p-8">Aucune statistique disponible.</p>;

  // Préparer les données basées sur le format réel
  const tasksByStatusData = [
    { status: "Terminées", value: stats.completed_tache },
    { status: "En cours", value: stats.in_progress_tache },
    { status: "En attente", value: stats.pending_tache },
  ];

  const tasksByPriorityData = [
    { priority: "Haute", value: stats.high_priority_tache },
    { priority: "Moyenne", value: stats.medium_priority_tache },
    { priority: "Basse", value: stats.low_priority_tache },
  ];

  const userActivityData = [
    { name: "Actifs", value: stats.active_users },
    { name: "Inactifs", value: stats.total_users - stats.active_users }
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Cartes de résumé */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Utilisateurs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_users}</div>
            <p className="text-xs text-muted-foreground">
              {stats.active_users} utilisateurs actifs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tâches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_tache}</div>
            <p className="text-xs text-muted-foreground">
              {stats.completed_tache} terminées • {stats.in_progress_tache} en cours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Équipes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_teams}</div>
            <p className="text-xs text-muted-foreground">
              Équipes créées
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Graphique tâches par statut */}
      {stats.total_tache > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Tâches par statut</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tasksByStatusData}
                    dataKey="value"
                    nameKey="status"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ status, value }) => `${status}: ${value}`}
                  >
                    {tasksByStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tâches par priorité</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tasksByPriorityData}
                    dataKey="value"
                    nameKey="priority"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ priority, value }) => `${priority}: ${value}`}
                  >
                    {tasksByPriorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index + 2 % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Graphique utilisateurs actifs/inactifs */}
      {stats.total_users > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Utilisateurs actifs vs inactifs</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userActivityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  <Cell fill="#4ade80" />
                  <Cell fill="#f87171" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Message si peu de données */}
      {stats.total_tache === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">
              Votre application est neuve ! Commencez par créer des tâches pour voir les statistiques détaillées.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}