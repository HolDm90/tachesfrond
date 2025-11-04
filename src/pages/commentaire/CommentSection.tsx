"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchCommentairesByTache, addCommentaireToTache } from "@/features/commentaires/commentairesSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CommentSectionProps {
  tacheId: number;
}

export default function CommentSection({ tacheId }: CommentSectionProps) {
  const dispatch = useAppDispatch();
  const { commentaires, loading } = useAppSelector((state) => state.commentaires);
  const [contenu, setContenu] = useState("");

  useEffect(() => {
    dispatch(fetchCommentairesByTache(tacheId));
  }, [tacheId, dispatch]);

  const handleAddComment = async () => {
    if (!contenu.trim()) return toast.error("Le commentaire ne peut pas être vide.");
    try {
      await dispatch(addCommentaireToTache({ tacheId, contenu }));
      setContenu("");
      toast.success("Commentaire ajouté ✅");
    } catch {
      toast.error("Erreur lors de l'ajout du commentaire");
    }
  };

  return (
    <div className="space-y-2 mt-4">
      <h4 className="font-semibold">💬 Commentaires</h4>

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <ul className="space-y-1">
          {commentaires.map((c) => (
            <li key={c.id} className="border p-2 rounded-md">
              <strong>{c.auteur.username} :</strong> {c.contenu}
              <div className="text-xs text-gray-500">{new Date(c.date_creation).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex space-x-2 mt-2">
        <Input
          placeholder="Ajouter un commentaire..."
          value={contenu}
          onChange={(e) => setContenu(e.target.value)}
        />
        <Button onClick={handleAddComment}>Envoyer</Button>
      </div>
    </div>
  );
}
