"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { Commentaire } from "@/services/commentaireService";
import { fetchCommentaires, addCommentaire } from "@/services/commentaireService";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Props {
  tacheId: number;
}

export default function CommentairesSection({ tacheId }: Props) {
  const [commentaires, setCommentaires] = useState<Commentaire[]>([]);
  const { register, handleSubmit, reset } = useForm<{ contenu: string }>();

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchCommentaires(tacheId);
        setCommentaires(data);
      } catch {
        toast.error("Erreur lors du chargement des commentaires");
      }
    })();
  }, [tacheId]);

  const onSubmit = async (values: { contenu: string }) => {
    try {
      const newComment = await addCommentaire(tacheId, values.contenu);
      setCommentaires((prev) => [...prev, newComment]);
      reset();
      toast.success("Commentaire ajouté !");
    } catch {
      toast.error("Erreur lors de l’ajout du commentaire");
    }
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Commentaires</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-4">
          {commentaires.length === 0 && (
            <p className="text-sm text-gray-500">Aucun commentaire pour l’instant</p>
          )}
          {commentaires.map((c) => (
            <div key={c.id} className="p-2 border rounded-md">
              <p className="text-sm font-medium">{c.auteur.username}</p>
              <p className="text-sm">{c.contenu}</p>
              <span className="text-xs text-gray-400">
                {new Date(c.date_creation).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
          <Input placeholder="Écrire un commentaire..." {...register("contenu", { required: true })} />
          <Button type="submit">Envoyer</Button>
        </form>
      </CardContent>
    </Card>
  );
}
