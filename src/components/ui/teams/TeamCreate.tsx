// src/components/teams/TeamCreate.tsx
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import api from "@/api/authService";
import {
  Input,
  Button,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
} from "@/components/ui";

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
}

interface FormValues {
  nom: string;
  members: number[];
}

export default function TeamCreate() {
  const { control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: { nom: "", members: [] },
  });
  const [users, setUsers] = useState<User[]>([]);
  const [teamId, setTeamId] = useState<number | null>(null);

  useEffect(() => {
    // Récupérer les membres validés par l'admin
    api.get("team-members/").then(res => setUsers(res.data.results));
  }, []);

  const onSubmit = async (data: FormValues) => {
    try {
      // 1️⃣ Créer l'équipe
      const res = await api.post("teams/", { nom: data.nom });
      const createdTeamId = res.data.id;
      setTeamId(createdTeamId);

      // 2️⃣ Ajouter les membres sélectionnés
      await Promise.all(
        data.members.map(userId =>
          api.post(`team-members/${createdTeamId}/add-member/`, { user_id: userId })
        )
      );

      toast({ title: "Équipe créée avec succès", variant: "success" });
      reset();
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.detail || "Impossible de créer l'équipe",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="nom">Nom de l'équipe</Label>
        <Controller
          name="nom"
          control={control}
          rules={{ required: "Le nom est obligatoire" }}
          render={({ field }) => <Input {...field} placeholder="Nom de l'équipe" />}
        />
      </div>

      <div>
        <Label>Membres de l'équipe</Label>
        <Controller
          name="members"
          control={control}
          render={({ field }) => (
            <Select multiple onValueChange={field.onChange} value={field.value.map(String)}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner des membres" />
              </SelectTrigger>
              <SelectContent>
                {users.map(user => (
                  <SelectItem key={user.id} value={user.id.toString()}>
                    {user.first_name} {user.last_name} ({user.email})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <Button type="submit">Créer l'équipe</Button>
    </form>
  );
}
