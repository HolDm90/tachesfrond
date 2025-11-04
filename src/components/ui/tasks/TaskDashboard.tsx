"use client";

import { useEffect, useState } from "react";
import axiosInstance from "@/api/axiosConfig";
import TaskEdit from "./TaskEdit";
import TaskDelete from "./TaskDelete";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

interface Task {
  id: number;
  titre: string;
  description: string;
  statut: number | null;
  priorite: string | null;
  assignee: number | null;
  equipe_id?: number;
}

export default function TaskDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("tasks/");
      setTasks(res.data);
    } catch (err) {
      toast.error("Impossible de charger les tâches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Card className="my-4">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Gestion des Tâches</CardTitle>
          <Button onClick={() => setShowCreate(true)}>➕ Nouvelle Tâche</Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p>Chargement...</p>
        ) : tasks.length === 0 ? (
          <p>Aucune tâche trouvée.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Titre</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Priorité</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.id}</TableCell>
                  <TableCell>{task.titre}</TableCell>
                  <TableCell>{task.statut ?? "-"}</TableCell>
                  <TableCell>{task.priorite ?? "-"}</TableCell>
                  <TableCell className="flex gap-2">
                    <TaskEdit taskId={task.id} onUpdated={fetchTasks} />
                    <TaskDelete taskId={task.id} onDeleted={fetchTasks} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>

      {showCreate && <TaskCreate onCreated={() => { setShowCreate(false); fetchTasks(); }} />}
    </Card>
  );
}
