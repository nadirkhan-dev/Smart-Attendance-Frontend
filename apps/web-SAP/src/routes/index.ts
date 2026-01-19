import { createFileRoute, redirect } from "@tanstack/react-router";
import { useAuthStore } from "../store/auth/auth.store";

function isEmployeeRole(role?: string) {
  const r = (role ?? "").toUpperCase();
  return r === "USER" || r === "EMPLOYEE";
}

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const { user } = useAuthStore.getState();


    const role = user?.role;

    throw redirect({
      to: isEmployeeRole(role) ? "/employee-dashboard" : "/hr-dashboard",
    });
  },
});
