// src/components/tasks/TaskCreateModal.tsx
"use client";

import { useState } from "react";
import TaskCreate from "./TaskCreate";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface TaskCreateModalProps {
  onCreated: () => void;
}

export default function TaskCreateModal({ onCreated }: TaskCreateModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>➕ Nouvelle Tâche</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Créer une nouvelle tâche</DialogTitle>
          <DialogDescription>
            Remplissez le formulaire pour ajouter une tâche.
          </DialogDescription>
        </DialogHeader>

        <TaskCreate
          onCreated={() => {
            onCreated();
            setOpen(false); // Ferme le modal après création
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
