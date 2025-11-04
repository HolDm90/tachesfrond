import { useEffect, useState } from "react";
import { getGlobalStats } from "@/services/statsService";
import type { GlobalStats } from "@/services/statsService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AdminDashboard() {
  const [stats, setStats] = useState<GlobalStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getGlobalStats();
        setStats(data);
      } catch (err: any) {
        console.error("Erreur lors du chargement des stats", err);
        setError("Impossible de charger les statistiques");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <p className="p-4">Chargement...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;
  if (!stats) return <p className="p-4">Aucune donnée disponible</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tableau de bord Admin</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Utilisateurs totaux</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.total_users}</p>
            <p className="text-xs text-muted-foreground">
              {stats.active_users} actifs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Tâches totales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.total_tache}</p>
            <p className="text-xs text-muted-foreground">
              Toutes les tâches
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Tâches terminées</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.completed_tache}</p>
            <p className="text-xs text-muted-foreground">
              {stats.total_tache > 0 ? Math.round((stats.completed_tache / stats.total_tache) * 100) : 0}% du total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Tâches en attente</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.pending_tache}</p>
            <p className="text-xs text-muted-foreground">
              En attente de traitement
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Deuxième ligne de cartes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Tâches en cours</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.in_progress_tache}</p>
            <p className="text-xs text-muted-foreground">
              En cours d'exécution
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Priorité haute</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.high_priority_tache}</p>
            <p className="text-xs text-muted-foreground">
              Tâches urgentes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Priorité moyenne</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.medium_priority_tache}</p>
            <p className="text-xs text-muted-foreground">
              Tâches normales
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Équipes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.total_teams}</p>
            <p className="text-xs text-muted-foreground">
              Équipes créées
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}