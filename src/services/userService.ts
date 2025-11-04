// src/services/userService.ts
import axiosInstance from "@/api/axiosConfig";

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_validated: boolean;
  groups: string[];
}

// ---------------------
// 🔹 ADMIN (gestion users)
// ---------------------

// Récupérer tous les utilisateurs
export const fetchUsers = async (): Promise<User[]> => {
  const res = await axiosInstance.get("/users/");
  return res.data.results;
};

// Mettre à jour un utilisateur (valider + assigner groupe)
export const updateUser = async (id: number, data: Partial<User>): Promise<User> => {
  const res = await axiosInstance.patch(`/users/${id}/`, data);
  return res.data;
};

// Supprimer un utilisateur
export const deleteUser = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/users/${id}/`);
};

// Créer un utilisateur (admin)
export const createUser = async (data: Partial<User> & { password: string }): Promise<User> => {
  const payload = {
    ...data,
    groups: data.groups && data.groups.length > 0 ? data.groups : ["Membre d'équipe"], // valeur par défaut
  };

  const res = await axiosInstance.post("/users/", payload);
  return res.data;
};


// ---------------------
// 🔹 UTILISATEUR CONNECTÉ (profil)
// ---------------------

// Récupérer son propre profil
export const getMe = async (): Promise<User> => {
  const res = await axiosInstance.get("/me/");
  return res.data;
};

// Mettre à jour son profil (prénom, nom, email)
export const updateProfile = async (
  id: number,
  data: Partial<User>
): Promise<User> => {
  const res = await axiosInstance.patch(`/users/${id}/`, data);
  return res.data;
};

// Changer son mot de passe
export const changePassword = async (data: {
  old_password: string;
  new_password: string;
}): Promise<void> => {
  await axiosInstance.post("/change-password/", data);
};
