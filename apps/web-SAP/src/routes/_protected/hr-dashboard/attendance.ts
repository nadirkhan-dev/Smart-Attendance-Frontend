import { createFileRoute } from "@tanstack/react-router";
import Attendance from "../../../pages/hr-dashboard/Attendance";

export const Route = createFileRoute("/_protected/hr-dashboard/attendance")({
	component: Attendance,
});
