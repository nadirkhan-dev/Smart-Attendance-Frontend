import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useAuthStore } from "../store/auth/auth.store";

function isEmployeeRole(role?: string) {
    const r = (role ?? "").toUpperCase();
    return r === "EMPLOYEE" || r === "USER";
}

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

        if (path.startsWith("/hr-dashboard") && isEmployeeRole(user.role)) {
            throw redirect({ to: "/employee-dashboard" });
        }

        if (path.startsWith("/employee-dashboard") && !isEmployeeRole(user.role)) {
            throw redirect({ to: "/hr-dashboard" });
        }
    },

    component: ProtectedLayout,
});

function ProtectedLayout() {
    return <Outlet />;
}
