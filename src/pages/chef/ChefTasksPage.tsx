"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loadTeamTaches, addTache, editTache, removeTache } from "@/features/taches/tacheSlice";
import { fetchTeamMembers } from "@/services/tacheService";
import type { Member, Tache } from "@/services/tacheService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function ChefTasksPage() {
  const dispatch = useAppDispatch();
  const { taches, loading } = useAppSelector((state) => state.taches);

  const [members, setMembers] = useState<Member[]>([]);
  const [newTitre, setNewTitre] = useState("");
  const [editingTache, setEditingTache] = useState<Tache | null>(null);

  useEffect(() => {
    dispatch(loadTeamTaches());
    fetchTeamMembers().then(setMembers).catch(err => toast.error("Erreur récupération membres"));
  }, [dispatch]);

  const handleAdd = async () => {
    if (!newTitre) return;
    try {
      await dispatch(addTache({
        titre: newTitre,
        description: "",
        statut: "A faire",
        priorite: "Moyenne",
        assignes: [],
        date_echeance: new Date().toISOString()
      })).unwrap();
      setNewTitre("");
      toast.success("Tâche créée ✅");
    } catch (err: any) { toast.error(err); }
  };

  const handleUpdate = async (tache: Tache) => {
    try {
      await dispatch(editTache({ id: tache.id, data: tache })).unwrap();
      setEditingTache(null);
      toast.success("Tâche mise à jour ✅");
    } catch (err: any) { toast.error(err); }
  };

  const handleDelete = async (id: number) => {
    try {
      await dispatch(removeTache(id)).unwrap();
      toast.success("Tâche supprimée ✅");
    } catch (err: any) { toast.error(err); }
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex space-x-2">
        <Input placeholder="Nouvelle tâche" value={newTitre} onChange={e => setNewTitre(e.target.value)} />
        <Button onClick={handleAdd}>Ajouter</Button>
      </div>

      {loading ? <p>Chargement...</p> : (
        <table className="w-full border">
          <thead>
            <tr>
              <th className="p-2 text-left">Titre</th>
              <th className="p-2 text-left">Statut</th>
              <th className="p-2 text-left">Priorité</th>
              <th className="p-2 text-left">Assignés</th>
              <th className="p-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {taches.map(t => (
              <tr key={t.id} className="border-b">
                <td className="p-2">
                  {editingTache?.id === t.id ? (
                    <Input value={t.titre} onChange={e => setEditingTache({ ...t, titre: e.target.value })} />
                  ) : t.titre}
                </td>

                <td className="p-2">
                  {editingTache?.id === t.id ? (
                    <Select value={t.statut} onValueChange={(val) => setEditingTache({ ...t, statut: val as any })}>
                      <SelectTrigger><SelectValue placeholder="Statut" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A faire">A faire</SelectItem>
                        <SelectItem value="En cours">En cours</SelectItem>
                        <SelectItem value="Terminé">Terminé</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : t.statut}
                </td>

                <td className="p-2">
                  {editingTache?.id === t.id ? (
                    <Select value={t.priorite} onValueChange={(val) => setEditingTache({ ...t, priorite: val as any })}>
                      <SelectTrigger><SelectValue placeholder="Priorité" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Basse">Basse</SelectItem>
                        <SelectItem value="Moyenne">Moyenne</SelectItem>
                        <SelectItem value="Haute">Haute</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : t.priorite}
                </td>

                <td className="p-2">
                  {editingTache?.id === t.id ? (
                    <Select
                      value={t.assignes.map(m => m.id.toString())}
                      onValueChange={(val) => setEditingTache({ ...t, assignes: members.filter(m => val.includes(m.id.toString())) })}
                      multiple
                    >
                      <SelectTrigger><SelectValue placeholder="Assignés" /></SelectTrigger>
                      <SelectContent>
                        {members.map(m => <SelectItem key={m.id} value={m.id.toString()}>{m.username}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  ) : t.assignes.map(m => m.username).join(", ")}
                </td>

                <td className="p-2 flex space-x-2 justify-center">
                  {editingTache?.id === t.id ? (
                    <Button size="sm" onClick={() => editingTache && handleUpdate(editingTache)}>💾</Button>
                  ) : (
                    <Button size="sm" onClick={() => setEditingTache(t)}>✏️</Button>
                  )}
                  <Button size="sm" onClick={() => handleDelete(t.id)}>🗑️</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
