// src/services/statsService.ts
import axiosInstance from "@/api/axiosConfig";

// Interface basée sur le format RÉEL de votre 
export interface GlobalStats {
  total_users: number;
  active_users: number;
  total_teams: number;
  total_tache: number;
  completed_tache: number;
  pending_tache: number;
  in_progress_tache: number;
  high_priority_tache: number;
  medium_priority_tache: number;
  low_priority_tache: number;
}


export interface AdminStatsDetail {
  total_users: number;
  active_users: number;
  total_teams: number;
  total_tache: number;
  completed_tache: number;
  pending_tache: number;
  in_progress_tache: number;
  high_priority_tache: number;
  medium_priority_tache: number;
  low_priority_tache: number;
}

export interface TeamStats {
  team_name: string;
  members_count: number;
  total_tache: number;
  completed_tache: number;
  pending_tache: number;
  in_progress_tache: number;
  high_priority_tache: number;
  medium_priority_tache: number;
  low_priority_tache: number;
}

export interface MemberStats {
  email: string;
  total_tache: number;
  completed_tache: number;
  pending_tache: number;
  in_progress_tache: number;
  high_priority_tache: number;
  medium_priority_tache: number;
  low_priority_tache: number;
}

export const fetchStatsDetail = async (): Promise<AdminStatsDetail> => {
  const res = await axiosInstance.get("/stats/global/");
  return res.data;
};

export const getGlobalStats = async (): Promise<GlobalStats> => {
  const res = await axiosInstance.get("/stats/global/");
  return res.data;
};

export const getTeamStats = async (): Promise<TeamStats> => {
  const res = await axiosInstance.get("/stats/team/");
  return res.data;
};

export const getMemberStats = async (): Promise<MemberStats> => {
  const res = await axiosInstance.get("/stats/member/");
  return res.data;
};

// Alias pour compatibilité
//export const fetchStatsDetail = getGlobalStats;
export const getAdminDashboardStats = getGlobalStats;
//export const getAdminDashboardStats = fetchStatsDetail;