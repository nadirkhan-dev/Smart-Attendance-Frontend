import { createFileRoute } from "@tanstack/react-router";
import ShiftManagementDashboard from "../../../pages/hr-dashboard/Shifts";

export const Route = createFileRoute("/_protected/hr-dashboard/shifts")({
	component: ShiftManagementDashboard,
});
