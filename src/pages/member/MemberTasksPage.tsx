// src/pages/member/MemberTasksPage.tsx
"use client";

import { useEffect, useState } from "react";
import { fetchMemberTaches} from "@/services/tacheService";
import type {Tache } from "@/services/tacheService";
import { toast } from "sonner";
import { Table, TableHeader, TableRow, TableCell, TableBody } from "@/components/ui/table";

export default function MemberTasksPage() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMemberTaches()
      .then(setTaches)
      .catch(() => toast.error("Erreur lors du chargement des tâches"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Mes Tâches</h1>

      {loading ? (
        <p>Chargement...</p>
      ) : taches.length === 0 ? (
        <p>Aucune tâche assignée pour le moment.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell>Titre</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Statut</TableCell>
              <TableCell>Priorité</TableCell>
              <TableCell>Date d'échéance</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {taches.map(t => (
              <TableRow key={t.id}>
                <TableCell>{t.titre}</TableCell>
                <TableCell>{t.description}</TableCell>
                <TableCell>{t.statut}</TableCell>
                <TableCell>{t.priorite}</TableCell>
                <TableCell>{new Date(t.date_echeance).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
