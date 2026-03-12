import { createFileRoute } from "@tanstack/react-router";
import History from "../../../pages/employee-dashboard/History";

export const Route = createFileRoute("/_protected/employee-dashboard/history")({
	component: History,
});
