import { useEffect, useState } from "react";
import { fetchAllStats } from "@/services/statsService";
import { Tache } from "@/services/tacheService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function StatsPage() {
  const [taches, setTaches] = useState<Tache[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchAllStats();
        setTaches(data);
      } catch {
        toast.error("Erreur de chargement des statistiques");
      }
    })();
  }, []);

  // Regrouper par statut
  const tachesParStatut = Object.values(
    taches.reduce((acc: any, t: Tache) => {
      acc[t.statut.nom] = acc[t.statut.nom] || { name: t.statut.nom, value: 0 };
      acc[t.statut.nom].value += 1;
      return acc;
    }, {})
  );

  // Regrouper par priorité
  const tachesParPriorite = Object.values(
    taches.reduce((acc: any, t: Tache) => {
      acc[t.priorite.nom] = acc[t.priorite.nom] || { name: t.priorite.nom, value: 0 };
      acc[t.priorite.nom].value += 1;
      return acc;
    }, {})
  );

  // Regrouper par membre
  const tachesParMembre = Object.values(
    taches.reduce((acc: any, t: Tache) => {
      const membreId = t.assigne_a || "Non assigné";
      acc[membreId] = acc[membreId] || { name: membreId.toString(), value: 0 };
      acc[membreId].value += 1;
      return acc;
    }, {})
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Par Statut */}
      <Card>
        <CardHeader>
          <CardTitle>Tâches par statut</CardTitle>
        </CardHeader>
        <CardContent>
          <PieChart width={300} height={250}>
            <Pie
              data={tachesParStatut}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {tachesParStatut.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </CardContent>
      </Card>

      {/* Par Priorité */}
      <Card>
        <CardHeader>
          <CardTitle>Tâches par priorité</CardTitle>
        </CardHeader>
        <CardContent>
          <PieChart width={300} height={250}>
            <Pie
              data={tachesParPriorite}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {tachesParPriorite.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </CardContent>
      </Card>

      {/* Par Membre */}
      <Card className="col-span-1 md:col-span-2">
        <CardHeader>
          <CardTitle>Tâches par membre</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChart width={600} height={300} data={tachesParMembre}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </CardContent>
      </Card>
    </div>
  );
}
