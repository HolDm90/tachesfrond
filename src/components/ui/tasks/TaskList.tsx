/* // src/components/tasks/TaskList.tsx
import { useEffect, useState } from "react";
import api from "@/api/authService";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
} from "@/components/ui";

interface Team {
  id: number;
  nom: string;
}

interface Statut {
  id: number;
  label: string;
}

interface Tache {
  id: number;
  titre: string;
  description: string;
  equipe: { id: number; nom: string } | null;
  statut: { id: number; label: string };
  priorite?: string;
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Tache[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [statuts, setStatuts] = useState<Statut[]>([]);

  const fetchTasks = async () => {
    const res = await api.get("taches/");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
    api.get("teams/").then(res => setTeams(res.data));
    api.get("statut/").then(res => setStatuts(res.data));
  }, []);

  const handleAssignTeam = async (taskId: number, teamId: number) => {
    try {
      const res = await api.post(`taches/${taskId}/assign-team/`, { team_id: teamId });
      setTasks(prev => prev.map(t => (t.id === taskId ? res.data : t)));
      toast({ title: "Équipe assignée", variant: "success" });
    } catch (error: any) {
      toast({ title: "Erreur", description: error.response?.data?.detail || "Impossible d'assigner l'équipe", variant: "destructive" });
    }
  };

  const handleChangeStatut = async (taskId: number, statutId: number) => {
    try {
      const res = await api.patch(`taches/${taskId}/`, { statut_id: statutId });
      setTasks(prev => prev.map(t => (t.id === taskId ? res.data : t)));
      toast({ title: "Statut mis à jour", variant: "success" });
    } catch (error: any) {
      toast({ title: "Erreur", description: error.response?.data?.detail || "Impossible de changer le statut", variant: "destructive" });
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Titre</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Équipe</TableHead>
          <TableHead>Statut</TableHead>
          <TableHead>Priorité</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map(task => (
          <TableRow key={task.id}>
            <TableCell>{task.titre}</TableCell>
            <TableCell>{task.description}</TableCell>
            <TableCell>
              <Select
                value={task.equipe?.id?.toString() || ""}
                onValueChange={(val) => handleAssignTeam(task.id, Number(val))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choisir équipe" />
                </SelectTrigger>
                <SelectContent>
                  {teams.map(team => (
                    <SelectItem key={team.id} value={team.id.toString()}>{team.nom}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell>
              <Select
                value={task.statut.id.toString()}
                onValueChange={(val) => handleChangeStatut(task.id, Number(val))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choisir statut" />
                </SelectTrigger>
                <SelectContent>
                  {statuts.map(s => (
                    <SelectItem key={s.id} value={s.id.toString()}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TableCell>
            <TableCell>{task.priorite}</TableCell>
            <TableCell>
              <Button onClick={() => handleChangeStatut(task.id, task.statut.id)}>Marquer comme terminée</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
 */

// src/components/tasks/TaskList.tsx
import { useEffect, useState } from "react";
import api from "@/api/authService";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { sonner } from "@/components/ui/sonner";
import TaskEdit from "./TaskEdit";

interface Task {
  id: number;
  titre: string;
  description: string;
  priorite: { id: number; libelle: string };
  statut: { id: number; libelle: string };
  assignee: { id: number; first_name: string; last_name: string };
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const fetchTasks = async () => {
    try {
      const res = await api.get("tasks/");
      setTasks(res.data.results);
    } catch (err) {
      toast({ title: "Erreur", description: "Impossible de charger les tâches", variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer cette tâche ?")) return;
    try {
      await api.delete(`tasks/${id}/`);
      toast({ title: "Tâche supprimée" });
      fetchTasks();
    } catch (err) {
      toast({ title: "Erreur", description: "Suppression échouée", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      {editingTask ? (
        <TaskEdit task={editingTask} onClose={() => setEditingTask(null)} onUpdated={fetchTasks} />
      ) : (
        tasks.map(task => (
          <Card key={task.id} className="p-4">
            <CardContent>
              <h3 className="font-bold">{task.titre}</h3>
              <p>{task.description}</p>
              <p className="text-sm">👤 {task.assignee?.first_name} {task.assignee?.last_name}</p>
              <p className="text-sm">⚡ {task.priorite?.libelle} | 📌 {task.statut?.libelle}</p>
              <div className="flex gap-2 mt-2">
                <Button size="sm" onClick={() => setEditingTask(task)}>Modifier</Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(task.id)}>Supprimer</Button>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
