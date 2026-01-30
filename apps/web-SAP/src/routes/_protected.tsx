import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useAuthStore } from "../store/auth/auth.store";
import { isEmployee, isHr } from "../services/roles.utils";

export const Route = createFileRoute("/_protected")({
    beforeLoad: ({ location }) => {
        const { accessToken, user } = useAuthStore.getState();

        if (!accessToken) {
            throw redirect({
                to: "/login",
                search: { redirect: location.href },
            });
        }

        if (!user) return;

        const path = location.pathname;

        // 👤 USER → employee dashboard only
        if (isEmployee(user.role) && path.startsWith("/hr-dashboard")) {
            throw redirect({ to: "/employee-dashboard" });
        }

        // 🧑‍💼 ADMIN / MANAGER / HR → hr dashboard only
        if (isHr(user.role) && path.startsWith("/employee-dashboard")) {
            throw redirect({ to: "/hr-dashboard" });
        }
    },

    component: () => <Outlet />,
});
