import axiosInstance from "@/api/axiosConfig";

// 📌 Définition du type Commentaire
export interface Commentaire {
  id: number;
  auteur: { id: number; username: string };
  contenu: string;
  date_creation: string;
  parent?: number | null;
}

// 📌 Récupérer les commentaires d'une tâche
export const fetchComments = async (tacheId: number): Promise<Commentaire[]> => {
  const res = await axiosInstance.get("commentaires/", {
    params: { content_type: "tache", object_id: tacheId },
  });
  return res.data;
};

// 📌 Ajouter un commentaire
export const addComment = async (
  tacheId: number,
  contenu: string,
  parent: number | null = null
): Promise<Commentaire> => {
  const res = await axiosInstance.post("commentaires/", {
    contenu,
    cible_type: "tache",   // <- backend doit accepter ce champ
    cible_id: tacheId,
    parent,
  });
  return res.data;
};

// 📌 Modifier un commentaire
export const editComment = async (id: number, contenu: string): Promise<Commentaire> => {
  const res = await axiosInstance.patch(`commentaires/${id}/`, { contenu });
  return res.data;
};

// 📌 Supprimer un commentaire
export const deleteComment = async (id: number): Promise<void> => {
  await axiosInstance.delete(`commentaires/${id}/`);
};
