import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useAuthStore } from "../store/auth/auth.store";

export const Route = createFileRoute("/_protected")({
    beforeLoad: () => {
        const { accessToken } = useAuthStore.getState();
        if (!accessToken) {
            throw redirect({ to: "/login" });
        }
    },
    component: ProtectedLayout,
});

function ProtectedLayout() {
    return <Outlet />;
}
