"use client";

import { FC } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppDispatch } from "@/redux/hooks";
import { createTeam } from "@/features/team/teamsSlice";

interface FormData {
  nom: string;
}

const CreateTeamForm: FC = () => {
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    dispatch(createTeam(data.nom));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <Input placeholder="Nom de l'équipe" {...register("nom", { required: true })} />
      <Button type="submit">Créer</Button>
    </form>
  );
};

export default CreateTeamForm;
