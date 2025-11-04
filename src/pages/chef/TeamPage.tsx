// src/pages/chef/TeamPage.tsx
"use client";

import { useEffect, useState } from "react";
import { fetchTeamMembers } from "@/services/tacheService";
import type { Member } from "@/services/tacheService";
import { toast } from "sonner";
import { Table, TableHeader, TableRow, TableCell, TableBody } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export default function TeamPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamMembers()
      .then(setMembers)
      .catch(() => toast.error("Erreur lors du chargement des membres"))
      .finally(() => setLoading(false));
  }, []);

  const handleRemove = (memberId: number) => {
    // Logique pour retirer un membre de l'équipe
    toast.success(`Membre ${memberId} retiré`);
    setMembers(prev => prev.filter(m => m.id !== memberId));
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Équipe</h1>

      {loading ? (
        <p>Chargement des membres...</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell>Nom d’utilisateur</TableCell>
              <TableCell>Email</TableCell>
              <TableCell className="text-center">Actions</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map(member => (
              <TableRow key={member.id}>
                <TableCell>{member.username}</TableCell>
                <TableCell>{member.email}</TableCell>
                <TableCell className="text-center">
                  <Button size="sm" variant="destructive" onClick={() => handleRemove(member.id)}>
                    Retirer
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
