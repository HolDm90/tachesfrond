import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axiosInstance from "@/api/axiosConfig"; // <-- correct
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

export default function TaskCreate({ onCreated }: { onCreated: () => void }) {
  const { register, handleSubmit, reset } = useForm<TaskFormData>();
  const [teams, setTeams] = useState<any[]>([]);
  const [priorities, setPriorities] = useState<any[]>([]);

  useEffect(() => {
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
    fetchOptions();
  }, []);

  const onSubmit = async (data: TaskFormData) => {
    try {
      await axiosInstance.post("tasks/", {
        titre: data.titre,
        description: data.description,
        equipe_id: data.team_id,
        priorite: data.priorite,
        date_debut: data.date_debut,
        date_echeance: data.date_echeance,
      });
      toast.success("✅ Tâche créée avec succès");
      reset();
      onCreated();
    } catch (err: any) {
      toast.error(err.response?.data?.detail || "Impossible de créer la tâche");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 border rounded-lg shadow">
      <h2 className="text-lg font-bold">Créer une tâche</h2>
      <Input placeholder="Titre" {...register("titre", { required: true })} />
      <Textarea placeholder="Description" {...register("description")} />

      <Select onValueChange={(v) => (document.querySelector<HTMLInputElement>("#team_id")!.value = v)}>
        <SelectTrigger><SelectValue placeholder="Sélectionner une équipe" /></SelectTrigger>
        <SelectContent>
          {teams.map((t) => <SelectItem key={t.id} value={t.id.toString()}>{t.nom}</SelectItem>)}
        </SelectContent>
      </Select>
      <input type="hidden" id="team_id" {...register("team_id", { required: true })} />

      <Select onValueChange={(v) => (document.querySelector<HTMLInputElement>("#priorite")!.value = v)}>
        <SelectTrigger><SelectValue placeholder="Sélectionner une priorité" /></SelectTrigger>
        <SelectContent>
          {priorities.map((p) => <SelectItem key={p.id} value={p.label}>{p.label}</SelectItem>)}
        </SelectContent>
      </Select>
      <input type="hidden" id="priorite" {...register("priorite", { required: true })} />

      <Input type="date" {...register("date_debut")} />
      <Input type="date" {...register("date_echeance")} />
      <Button type="submit">Créer</Button>
    </form>
  );
}
