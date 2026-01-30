export const ROLES = {
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  HR: "HR",
  USER: "USER",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
