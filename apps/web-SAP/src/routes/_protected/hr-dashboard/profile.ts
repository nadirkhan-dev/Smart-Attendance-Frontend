import { createFileRoute } from "@tanstack/react-router";
import HrProfile from "../../../pages/hr-dashboard/Profile";

export const Route = createFileRoute("/_protected/hr-dashboard/profile")({
	component: HrProfile,
});
