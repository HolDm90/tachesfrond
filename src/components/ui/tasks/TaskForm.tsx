// src/components/tasks/TaskForm.tsx
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import api from "@/api/authService";  // ton axios config
import {
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Button,
  Label,
  toast
} from "@/components/ui";



interface Priorite {
  id: number;
  label: string;
}

interface Statut {
  id: number;
  label: string;
}

interface Team {
  id: number;
  nom: string;
}

interface TaskFormData {
  titre: string;
  description: string;
  equipe_id: number;
  priorite?: string;
  statut_id?: number;
  date_debut?: string;
  date_echeance?: string;
}

export default function TaskForm() {
  const { register, handleSubmit, control, reset } = useForm<TaskFormData>();
  const [teams, setTeams] = useState<Team[]>([]);
  const [priorites, setPriorites] = useState<Priorite[]>([]);
  const [statuts, setStatuts] = useState<Statut[]>([]);

  useEffect(() => {
    // Récupérer les équipes du chef
    api.get("teams/").then(res => setTeams(res.data));
    // Récupérer les priorités
    api.get("priorite/").then(res => setPriorites(res.data));
    // Récupérer les statuts
    api.get("statut/").then(res => setStatuts(res.data));
  }, []);

  const onSubmit = async (data: TaskFormData) => {
    try {
      const response = await api.post("taches/", data);
      toast({
        title: "Tâche créée",
        description: `La tâche "${response.data.titre}" a été ajoutée avec succès.`,
        variant: "success",
      });
      reset();
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.detail || "Impossible de créer la tâche.",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="titre">Titre</Label>
        <Input {...register("titre", { required: true })} id="titre" placeholder="Titre de la tâche" />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea {...register("description")} id="description" placeholder="Description détaillée" />
      </div>

      <div>
        <Label htmlFor="equipe_id">Équipe</Label>
        <Controller
          control={control}
          name="equipe_id"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value?.toString()}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir une équipe" />
              </SelectTrigger>
              <SelectContent>
                {teams.map(team => (
                  <SelectItem key={team.id} value={team.id.toString()}>{team.nom}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div>
        <Label htmlFor="priorite">Priorité</Label>
        <Controller
          control={control}
          name="priorite"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir la priorité" />
              </SelectTrigger>
              <SelectContent>
                {priorites.map(p => (
                  <SelectItem key={p.id} value={p.label}>{p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div>
        <Label htmlFor="statut_id">Statut</Label>
        <Controller
          control={control}
          name="statut_id"
          render={({ field }) => (
            <Select onValueChange={(v) => field.onChange(Number(v))} value={field.value?.toString()}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir le statut" />
              </SelectTrigger>
              <SelectContent>
                {statuts.map(s => (
                  <SelectItem key={s.id} value={s.id.toString()}>{s.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex gap-4">
        <div>
          <Label htmlFor="date_debut">Date de début</Label>
          <Input type="date" {...register("date_debut")} />
        </div>
        <div>
          <Label htmlFor="date_echeance">Date d'échéance</Label>
          <Input type="date" {...register("date_echeance")} />
        </div>
      </div>

      <Button type="submit">Créer la tâche</Button>
    </form>
  );
}
