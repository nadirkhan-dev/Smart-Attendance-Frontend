import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_protected/hr-dashboard/profile")({
	beforeLoad: () => {
		throw redirect({
			to: "/hr-dashboard/settings",
			hash: "profile",
		});
	},
});
