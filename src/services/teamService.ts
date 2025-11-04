// src/services/teamService.ts
import axiosInstance from "@/api/axiosConfig";

export interface Member {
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
  chef?: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
  };
  members: Member[];
  created_at?: string;
}

export interface Tache {
  id: number;
  titre: string;
  description?: string;
  statut: string;
  priorite: string;
  assignee?: Member;
  equipe?: number;
  created_at: string;
  echeance?: string;
}

// Interface étendue pour les équipes avec tâches
export interface TeamWithTasks extends Team {
  taches_count: number;
  taches: Tache[];
}

// -------------------- Membres -------------------- //

// Récupérer tous les membres validés (role=membre & is_validated=true)
export const fetchValidatedMembers = async (): Promise<Member[]> => {
  const res = await axiosInstance.get("users/?role=membre&is_validated=true");
  console.log("📊 Données membres:", res.data);
  // Si l'API retourne { results: [...] } ou autre structure
  return Array.isArray(res.data) ? res.data : res.data.results || res.data.data || [];
};

// -------------------- Équipes -------------------- //

// Récupérer toutes les équipes
export const fetchTeams = async (): Promise<Team[]> => {
  const res = await axiosInstance.get("teams/");
  console.log("📊 Données équipes:", res.data);
  
  // Gérer différentes structures de réponse
  if (Array.isArray(res.data)) {
    return res.data;
  } else if (res.data.results && Array.isArray(res.data.results)) {
    return res.data.results;
  } else if (res.data.data && Array.isArray(res.data.data)) {
    return res.data.data;
  } else {
    console.warn("Structure de données inattendue:", res.data);
    return [];
  }
};

// Récupérer toutes les équipes avec leurs tâches
export const fetchTeamsWithTasks = async (): Promise<TeamWithTasks[]> => {
  try {
    const [teams, taches] = await Promise.all([
      fetchTeams(),
      fetchAllTaches()
    ]);

    console.log("🔍 Équipes récupérées:", teams);
    console.log("🔍 Tâches récupérées:", taches);

    // Vérifier que teams est bien un tableau
    if (!Array.isArray(teams)) {
      console.error("Teams n'est pas un tableau:", teams);
      return [];
    }

    // Associer les tâches aux équipes
    const teamsWithTasks = teams.map(team => {
      const teamTaches = Array.isArray(taches) 
        ? taches.filter(tache => tache.equipe === team.id)
        : [];
      
      return {
        ...team,
        taches_count: teamTaches.length,
        taches: teamTaches
      };
    });

    console.log("🎯 Équipes avec tâches:", teamsWithTasks);
    return teamsWithTasks;

  } catch (error) {
    console.error("❌ Erreur dans fetchTeamsWithTasks:", error);
    return [];
  }
};

// Créer une équipe
export const createTeam = async (data: { nom: string }): Promise<Team> => {
  const res = await axiosInstance.post("teams/", data);
  return res.data;
};

// Mettre à jour une équipe
export const updateTeam = async (id: number, data: Partial<Team>): Promise<Team> => {
  const res = await axiosInstance.patch(`teams/${id}/`, data);
  return res.data;
};

// Supprimer une équipe
export const deleteTeam = async (id: number): Promise<void> => {
  await axiosInstance.delete(`teams/${id}/`);
};

// Ajouter un membre à une équipe
export const addMemberToTeam = async (teamId: number, userId: number): Promise<Team> => {
  const res = await axiosInstance.post(`teams/${teamId}/add-member/`, { user_id: userId });
  return res.data;
};

// Retirer un membre d'une équipe
export const removeMemberFromTeam = async (teamId: number, userId: number): Promise<Team> => {
  const res = await axiosInstance.post(`teams/${teamId}/remove-member/`, { user_id: userId });
  return res.data;
};

// -------------------- Tâches -------------------- //

// Récupérer toutes les tâches
export const fetchAllTaches = async (): Promise<Tache[]> => {
  const res = await axiosInstance.get("taches/");
  console.log("📊 Données tâches:", res.data);
  
  // Gérer différentes structures de réponse
  if (Array.isArray(res.data)) {
    return res.data;
  } else if (res.data.results && Array.isArray(res.data.results)) {
    return res.data.results;
  } else if (res.data.data && Array.isArray(res.data.data)) {
    return res.data.data;
  } else {
    console.warn("Structure de données inattendue pour les tâches:", res.data);
    return [];
  }
};

// Récupérer les tâches d'une équipe spécifique
export const fetchTachesByTeam = async (teamId: number): Promise<Tache[]> => {
  const res = await axiosInstance.get(`taches/?equipe=${teamId}`);
  const data = res.data;
  
  if (Array.isArray(data)) {
    return data;
  } else if (data.results && Array.isArray(data.results)) {
    return data.results;
  } else if (data.data && Array.isArray(data.data)) {
    return data.data;
  } else {
    return [];
  }
};