"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axiosInstance from "@/api/axiosConfig";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/sonner";

interface TaskFormData {
  titre: string;
  description: string;
  team_id: string;
  priorite: string;
  date_debut: string;
  date_echeance: string;
}

interface TaskEditProps {
  taskId: number;
  onUpdated: () => void;
}

export default function TaskEdit({ taskId, onUpdated }: TaskEditProps) {
  const { register, handleSubmit, reset, setValue, watch } = useForm<TaskFormData>();
  const [teams, setTeams] = useState<any[]>([]);
  const [priorities, setPriorities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch options pour Select
  const fetchOptions = async () => {
    try {
      const [t, p] = await Promise.all([
        axiosInstance.get("teams/"),
        axiosInstance.get("priorite/"),
      ]);
      setTeams(t.data.results || t.data);
      setPriorities(p.data.results || p.data);
    } catch (err) {
      console.error("Erreur chargement options", err);
    }
  };

  // Fetch task à modifier
  const fetchTask = async () => {
    try {
      const res = await axiosInstance.get(`tasks/${taskId}/`);
      const t = res.data;
      reset({
        titre: t.titre,
        description: t.description,
        team_id: t.equipe_id?.toString() || "",
        priorite: t.priorite || "",
        date_debut: t.date_debut || "",
        date_echeance: t.date_echeance || "",
      });
    } catch (err) {
      toast.error("Impossible de charger la tâche");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOptions();
    fetchTask();
  }, [taskId]);

  const onSubmit = async (data: TaskFormData) => {
    try {
      await axiosInstance.put(`tasks/${taskId}/`, {
        titre: data.titre,
        description: data.description,
        equipe_id: data.team_id,
        priorite: data.priorite,
        date_debut: data.date_debut,
        date_echeance: data.date_echeance,
      });
      toast.success("✅ Tâche mise à jour avec succès");
      onUpdated();
    } catch (err: any) {
      toast.error(err.response?.data?.detail || "Impossible de mettre à jour la tâche");
    }
  };

  if (loading) return <p className="p-4">Chargement...</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded-lg shadow">
      <h2 className="text-lg font-bold">Modifier la tâche</h2>

      <Input placeholder="Titre" {...register("titre", { required: true })} />
      <Textarea placeholder="Description" {...register("description")} />

      {/* Sélection équipe */}
      <Select onValueChange={(v) => setValue("team_id", v)} value={watch("team_id")}>
        <SelectTrigger><SelectValue placeholder="Sélectionner une équipe" /></SelectTrigger>
        <SelectContent>
          {teams.map((t) => (
            <SelectItem key={t.id} value={t.id.toString()}>{t.nom}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <input type="hidden" {...register("team_id", { required: true })} />

      {/* Sélection priorité */}
      <Select onValueChange={(v) => setValue("priorite", v)} value={watch("priorite")}>
        <SelectTrigger><SelectValue placeholder="Sélectionner une priorité" /></SelectTrigger>
        <SelectContent>
          {priorities.map((p) => (
            <SelectItem key={p.id} value={p.label}>{p.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <input type="hidden" {...register("priorite", { required: true })} />

      {/* Dates */}
      <Input type="date" {...register("date_debut")} />
      <Input type="date" {...register("date_echeance")} />

      <Button type="submit">Mettre à jour</Button>
    </form>
  );
}
