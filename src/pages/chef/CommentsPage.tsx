"use client";

import { useEffect, useState } from "react";
import { fetchComments, addComment, editComment, deleteComment} from "@/services/commentaireService";
import type { Commentaire} from "@/services/commentaireService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function CommentsPage() {
  const [comments, setComments] = useState<Commentaire[]>([]);
  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState("");

  const loadComments = async () => {
    try {
      const data = await fetchComments();
      setComments(data);
    } catch (err: any) {
      toast.error("Erreur lors du chargement des commentaires");
    }
  };

  useEffect(() => { loadComments(); }, []);

  const handleAdd = async (tacheId: number) => {
    if (!newComment.trim()) return;
    try {
      const comment = await addComment(tacheId, newComment);
      setComments([comment, ...comments]);
      setNewComment("");
      toast.success("Commentaire ajouté ✅");
    } catch (err: any) { toast.error("Erreur ajout commentaire"); }
  };

  const handleUpdate = async (id: number) => {
    if (!editingContent.trim()) return;
    try {
      const updated = await editComment(id, editingContent);
      setComments(comments.map(c => c.id === id ? updated : c));
      setEditingId(null);
      setEditingContent("");
      toast.success("Commentaire mis à jour ✅");
    } catch (err: any) { toast.error("Erreur mise à jour"); }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteComment(id);
      setComments(comments.filter(c => c.id !== id));
      toast.success("Commentaire supprimé ✅");
    } catch (err: any) { toast.error("Erreur suppression"); }
  };

  return (
    <div className="p-4 space-y-4">
      {comments.map((c) => (
        <div key={c.id} className="border p-2 rounded-md">
          <p className="text-sm text-gray-500">{c.auteur} • {new Date(c.date_creation).toLocaleString()}</p>
          {editingId === c.id ? (
            <div className="flex space-x-2 mt-1">
              <Input value={editingContent} onChange={(e) => setEditingContent(e.target.value)} />
              <Button size="sm" onClick={() => handleUpdate(c.id)}>💾</Button>
              <Button size="sm" onClick={() => setEditingId(null)}>❌</Button>
            </div>
          ) : (
            <p className="mt-1">{c.contenu}</p>
          )}
          {editingId !== c.id && (
            <div className="flex space-x-2 mt-2">
              <Button size="sm" onClick={() => { setEditingId(c.id); setEditingContent(c.contenu); }}>✏️ Modifier</Button>
              <Button size="sm" onClick={() => handleDelete(c.id)}>🗑️ Supprimer</Button>
            </div>
          )}
        </div>
      ))}

      {/* Ajouter un commentaire */}
      <div className="flex space-x-2 mt-4">
        <Input placeholder="Ajouter un commentaire..." value={newComment} onChange={e => setNewComment(e.target.value)} />
        <Button onClick={() => handleAdd(0)}>Ajouter</Button> {/* ici tu peux lier à la tâche */}
      </div>
    </div>
  );
}
