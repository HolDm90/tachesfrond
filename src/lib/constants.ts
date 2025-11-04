// lib/constants.ts
export const GROUP_MAP = {
  membre: "Membre d'équipe",
  chef: "Chef d'équipe",
  admin: "Admin",
} as const;

export type GroupKey = keyof typeof GROUP_MAP;