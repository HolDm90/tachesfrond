import { useEffect, useState } from "react";
import { getTeamStats } from "@/services/statsService";
import type { TeamStats } from "@/services/statsService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface ChefDashboardProps {
  teamId: number; // id de l'équipe du chef
}

export default function ChefDashboard({ teamId }: ChefDashboardProps) {
  const [stats, setStats] = useState<TeamStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getTeamStats(teamId);
        setStats(data);
      } catch (err: any) {
        console.error("Erreur lors du chargement des stats équipe", err);
        setError("Impossible de charger les statistiques de l'équipe");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [teamId]);

  if (loading) return <p className="p-4">Chargement...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;
  if (!stats) return <p className="p-4">Aucune donnée disponible</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard Équipe : {stats.team_name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total tâches</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.total_tasks}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Terminées</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.completed_tasks}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
