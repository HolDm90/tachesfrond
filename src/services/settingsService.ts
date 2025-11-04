// frontend/src/services/settingsService.ts
import axiosInstance from '@/api/axiosConfig';

// ==================== INTERFACES ====================

export interface AppSettings {
  id: number;
  app_name: string;
  language: string;
  timezone: string;
  date_format: string;
  items_per_page: number;
  enable_notifications: boolean;
  theme: string;
  updated_at: string;
}

export interface UserSettings {
  id: number;
  auto_validate_users: boolean;
  default_group_for_new_users: string;
  send_validation_email: boolean;
  send_registration_email: boolean;
  password_min_length: number;
  require_password_change_days: number;
  updated_at: string;
}

export interface TeamSettings {
  id: number;
  max_members_per_team: number;
  max_teams_per_chef: number;
  allow_member_leave_team: boolean;
  chef_can_delete_team: boolean;
  notify_on_member_added: boolean;
  notify_on_member_removed: boolean;
  updated_at: string;
}

export interface TacheSettings {
  id: number;
  default_status: string;
  default_priority: string;
  membre_can_update_status: boolean;
  membre_can_comment: boolean;
  chef_only_delete: boolean;
  require_date_echeance: boolean;
  notify_before_echeance_days: number;
  auto_close_completed_days: number;
  max_taches_per_team: number;
  updated_at: string;
}

export interface CommentaireSettings {
  id: number;
  allow_nested_replies: boolean;
  max_reply_depth: number;
  enable_soft_delete: boolean;
  author_can_edit_minutes: number;
  author_can_delete_own: boolean;
  chef_can_delete_all: boolean;
  max_comment_length: number;
  notify_on_comment: boolean;
  notify_on_reply: boolean;
  updated_at: string;
}

export interface EmailSettings {
  id: number;
  smtp_host: string;
  smtp_port: number;
  smtp_username: string;
  smtp_password?: string; // write_only dans le backend
  use_tls: boolean;
  use_ssl: boolean;
  from_email: string;
  from_name: string;
  updated_at: string;
}

export interface NotificationSettings {
  id: number;
  enable_email_notifications: boolean;
  enable_in_app_notifications: boolean;
  notify_user_validation: boolean;
  notify_group_change: boolean;
  notify_task_assigned: boolean;
  notify_task_completed: boolean;
  notify_task_overdue: boolean;
  notify_status_change: boolean;
  notify_new_team_member: boolean;
  enable_daily_digest: boolean;
  daily_digest_time: string;
  updated_at: string;
}

// ==================== API CALLS ====================

// ===== APP SETTINGS =====
export const fetchAppSettings = async (): Promise<AppSettings> => {
  const res = await axiosInstance.get('/settings/app/');
  return res.data;
};

export const updateAppSettings = async (data: Partial<AppSettings>): Promise<AppSettings> => {
  const res = await axiosInstance.put('/settings/app/1/', data);
  return res.data;
};

// ===== USER SETTINGS =====
export const fetchUserSettings = async (): Promise<UserSettings> => {
  const res = await axiosInstance.get('/settings/users/');
  return res.data;
};

export const updateUserSettings = async (data: Partial<UserSettings>): Promise<UserSettings> => {
  const res = await axiosInstance.put('/settings/users/1/', data);
  return res.data;
};

// ===== TEAM SETTINGS =====
export const fetchTeamSettings = async (): Promise<TeamSettings> => {
  const res = await axiosInstance.get('/settings/teams/');
  return res.data;
};

export const updateTeamSettings = async (data: Partial<TeamSettings>): Promise<TeamSettings> => {
  const res = await axiosInstance.put('/settings/teams/1/', data);
  return res.data;
};

// ===== TACHE SETTINGS =====
export const fetchTacheSettings = async (): Promise<TacheSettings> => {
  const res = await axiosInstance.get('/settings/taches/');
  return res.data;
};

export const updateTacheSettings = async (data: Partial<TacheSettings>): Promise<TacheSettings> => {
  const res = await axiosInstance.put('/settings/taches/1/', data);
  return res.data;
};

// ===== COMMENTAIRE SETTINGS =====
export const fetchCommentaireSettings = async (): Promise<CommentaireSettings> => {
  const res = await axiosInstance.get('/settings/commentaires/');
  return res.data;
};

export const updateCommentaireSettings = async (data: Partial<CommentaireSettings>): Promise<CommentaireSettings> => {
  const res = await axiosInstance.put('/settings/commentaires/1/', data);
  return res.data;
};

// ===== EMAIL SETTINGS =====
export const fetchEmailSettings = async (): Promise<EmailSettings> => {
  const res = await axiosInstance.get('/settings/email/');
  return res.data;
};

export const updateEmailSettings = async (data: Partial<EmailSettings>): Promise<EmailSettings> => {
  const res = await axiosInstance.put('/settings/email/1/', data);
  return res.data;
};

export const testEmailConnection = async (): Promise<{ success: boolean; message: string }> => {
  const res = await axiosInstance.post('/settings/email/test_connection/');
  return res.data;
};

// ===== NOTIFICATION SETTINGS =====
export const fetchNotificationSettings = async (): Promise<NotificationSettings> => {
  const res = await axiosInstance.get('/settings/notifications/');
  return res.data;
};

export const updateNotificationSettings = async (data: Partial<NotificationSettings>): Promise<NotificationSettings> => {
  const res = await axiosInstance.put('/settings/notifications/1/', data);
  return res.data;
};