import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "../../../pages/employee-dashboard/Dashboard";

export const Route = createFileRoute("/_protected/employee-dashboard/")({
	component: Dashboard,
});
