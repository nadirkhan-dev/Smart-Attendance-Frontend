import { Role, ROLES } from "../types/roles";

export const isEmployee = (role?: Role) => {
  return role === ROLES.USER;
};

export const isHr = (role?: Role) => {
  return (
    role === ROLES.ADMIN ||
    role === ROLES.MANAGER ||
    role === ROLES.HR
  );
};
