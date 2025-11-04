// src/hooks/useUserGroup.ts
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

/**
 * Retourne le groupe principal de l'utilisateur connecté.
 * Priorité : admin > chef > membre
 */
export const useUserGroup = (): "admin" | "chef" | "membre" | null => {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user?.groups || user.groups.length === 0) return null;

  if (user.groups.includes("admin")) return "admin";
  if (user.groups.includes("chef")) return "chef";
  if (user.groups.includes("membre")) return "membre";

  return null;
};
