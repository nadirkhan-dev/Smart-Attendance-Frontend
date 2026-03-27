import { createFileRoute } from "@tanstack/react-router";
import Shifts from "../../../pages/employee-dashboard/Shifts";

export const Route = createFileRoute("/_protected/employee-dashboard/shifts")({
	component: Shifts,
});
