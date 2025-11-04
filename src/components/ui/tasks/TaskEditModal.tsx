// src/components/tasks/TaskEditModal.tsx
"use client";

import { useState } from "react";
import TaskEdit from "./TaskEdit";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface TaskEditModalProps {
  task: any;
  onUpdated: () => void;
}

export default function TaskEditModal({ task, onUpdated }: TaskEditModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          ✏️ Éditer
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Modifier la tâche</DialogTitle>
          <DialogDescription>
            Modifiez les informations de la tâche et sauvegardez.
          </DialogDescription>
        </DialogHeader>

        <TaskEditModal
          task={task}
          onUpdated={() => {
            onUpdated();
            setOpen(false); // Ferme le modal après édition
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
