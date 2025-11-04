// src/pages/member/MemberCommentsPage.tsx
"use client";

import { useEffect, useState } from "react";
import { fetchMemberTaches, addComment } from "@/services/tacheService";
import type {Tache, Commentaire } from "@/services/tacheService";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function MemberCommentsPage() {
  const [taches, setTaches] = useState<Tache[]>([]);
  const [loading, setLoading] = useState(true);
  const [newComments, setNewComments] = useState<Record<number, string>>({});

  useEffect(() => {
    fetchMemberTaches()
      .then(setTaches)
      .catch(() => toast.error("Erreur lors du chargement des tâches"))
      .finally(() => setLoading(false));
  }, []);

  const handleAddComment = async (tacheId: number) => {
    const commentText = newComments[tacheId];
    if (!commentText) return;

    try {
      const comment: Commentaire = await addComment(tacheId, commentText);
      setTaches(prev =>
        prev.map(t =>
          t.id === tacheId
            ? { ...t, commentaires: [...t.commentaires, comment] }
            : t
        )
      );
      setNewComments(prev => ({ ...prev, [tacheId]: "" }));
      toast.success("Commentaire ajouté ✅");
    } catch {
      toast.error("Erreur lors de l'ajout du commentaire");
    }
  };

  if (loading) return <p className="p-4">Chargement...</p>;
  if (taches.length === 0) return <p className="p-4">Aucune tâche pour le moment.</p>;

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-bold">Mes Commentaires</h1>

      {taches.map(t => (
        <div key={t.id} className="border rounded p-4 space-y-2">
          <h2 className="font-semibold">{t.titre}</h2>
          <p>{t.description}</p>

          <div className="space-y-1">
            <h3 className="font-medium">Commentaires :</h3>
            {t.commentaires.length === 0 ? (
              <p>Aucun commentaire</p>
            ) : (
              t.commentaires.map(c => (
                <div key={c.id} className="border-b last:border-b-0 p-1">
                  <span className="font-semibold">{c.auteur.username}:</span> {c.contenu}
                </div>
              ))
            )}
          </div>

          <div className="flex space-x-2 mt-2">
            <Input
              placeholder="Ajouter un commentaire"
              value={newComments[t.id] || ""}
              onChange={e => setNewComments(prev => ({ ...prev, [t.id]: e.target.value }))}
            />
            <Button onClick={() => handleAddComment(t.id)}>Envoyer</Button>
          </div>
        </div>
      ))}
    </div>
  );
}
