import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "../../../pages/hr-dashboard/Dashboard";

export const Route = createFileRoute("/_protected/hr-dashboard/")({
	component: Dashboard,
});
