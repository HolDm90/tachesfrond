import { useEffect, useState } from "react";
import { getMemberStats} from "@/services/statsService";
import type { MemberStats } from "@/services/statsService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface MemberDashboardProps {
  memberId: number; // id du membre connecté
}

export default function MemberDashboard({ memberId }: MemberDashboardProps) {
  const [stats, setStats] = useState<MemberStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getMemberStats(memberId);
        setStats(data);
      } catch (err: any) {
        console.error("Erreur lors du chargement des stats membre", err);
        setError("Impossible de charger vos statistiques");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [memberId]);

  if (loading) return <p className="p-4">Chargement...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;
  if (!stats) return <p className="p-4">Aucune donnée disponible</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Mes Statistiques</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Tâches assignées</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.assigned_tasks}</p>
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
