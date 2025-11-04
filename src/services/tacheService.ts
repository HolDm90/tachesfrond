// src/services/tacheService.ts
import axiosInstance from "@/api/axiosConfig";

// 📌 Interfaces principales
export interface Statut {
  id: number;
  nom: string;
}

export interface Priorite {
  id: number;
  nom: string;
}

export interface Commentaire {
  id: number;
  auteur: { id: number; username: string; email: string; first_name?: string; last_name?: string };
  contenu: string;
  date_creation: string;
  parent?: number | null;
}

export interface User {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
  is_validated?: boolean;
}

export interface Team {
  id: number;
  nom: string;
  description?: string;
}

export interface Tache {
  id: number;
  titre: string;
  description: string;
  priorite: Priorite;
  statut: Statut;
  assigne_a: User | null;
  equipe: Team | null;
  date_creation: string;
  date_echeance?: string;
  commentaires: Commentaire[];
  createur?: User;
}

// Fonction utilitaire pour extraire les données d'un tableau selon la structure de l'API
const extractArrayData = (data: any): any[] => {
  console.log("📊 Structure des données reçues:", data);
  
  if (Array.isArray(data)) {
    return data;
  } else if (data && Array.isArray(data.results)) {
    return data.results;
  } else if (data && Array.isArray(data.data)) {
    return data.data;
  } else if (data && typeof data === 'object') {
    // Si c'est un objet unique, le mettre dans un tableau
    return [data];
  } else {
    console.warn("Structure de données inattendue, retour d'un tableau vide");
    return [];
  }
};

// ====================== 📌 TÂCHES ======================

// Récupérer toutes les tâches
export const fetchTaches = async (): Promise<Tache[]> => {
  try {
    console.log("🔄 Chargement des tâches...");
    const res = await axiosInstance.get("taches/");
    const data = extractArrayData(res.data);
    console.log(`✅ ${data.length} tâches chargées`);
    return data;
  } catch (error) {
    console.error("❌ Erreur lors du chargement des tâches:", error);
    return [];
  }
};

// Récupérer les tâches assignées au membre connecté
export const fetchMemberTaches = async (): Promise<Tache[]> => {
  const res = await axiosInstance.get("taches/membres/");
  return extractArrayData(res.data);
};

// Créer une nouvelle tâche
export const createTache = async (data: Partial<Tache>): Promise<Tache> => {
  const res = await axiosInstance.post("taches/", data);
  return res.data;
};

// Mettre à jour une tâche
export const updateTache = async (id: number, data: Partial<Tache>): Promise<Tache> => {
  const res = await axiosInstance.patch(`taches/${id}/`, data);
  return res.data;
};

// Supprimer une tâche
export const deleteTache = async (id: number): Promise<void> => {
  await axiosInstance.delete(`taches/${id}/`);
};

// ====================== 📌 STATUTS & PRIORITÉS ======================

export const fetchPriorites = async (): Promise<Priorite[]> => {
  const res = await axiosInstance.get("priorites/");
  return extractArrayData(res.data);
};

export const fetchStatuts = async (): Promise<Statut[]> => {
  const res = await axiosInstance.get("statuts/");
  return extractArrayData(res.data);
};

// ====================== 📌 MEMBRES ======================

export const fetchTeamMembers = async (): Promise<User[]> => {
  const res = await axiosInstance.get("/team/members/");
  return extractArrayData(res.data);
};

// Récupérer tous les utilisateurs (pour admin)
export const fetchAllUsers = async (): Promise<User[]> => {
  const res = await axiosInstance.get("users/");
  return extractArrayData(res.data);
};

// ====================== 📌 ÉQUIPES ======================

export const fetchTeams = async (): Promise<Team[]> => {
  const res = await axiosInstance.get("teams/");
  return extractArrayData(res.data);
};

// ====================== 📌 COMMENTAIRES ======================

// Récupérer les commentaires d'une tâche
export const fetchComments = async (tacheId: number): Promise<Commentaire[]> => {
  const res = await axiosInstance.get("commentaires/", {
    params: { content_type: "tache", object_id: tacheId },
  });
  return extractArrayData(res.data);
};

// Ajouter un commentaire
export const addComment = async (
  tacheId: number,
  contenu: string,
  parent: number | null = null
): Promise<Commentaire> => {
  const res = await axiosInstance.post("commentaires/", {
    contenu,
    cible_type: "tache",
    cible_id: tacheId,
    parent,
  });
  return res.data;
};

// Modifier un commentaire
export const editComment = async (id: number, contenu: string): Promise<Commentaire> => {
  const res = await axiosInstance.patch(`commentaires/${id}/`, { contenu });
  return res.data;
};

// Supprimer un commentaire
export const deleteComment = async (id: number): Promise<void> => {
  await axiosInstance.delete(`commentaires/${id}/`);
};