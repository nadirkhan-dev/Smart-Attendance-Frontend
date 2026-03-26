import { createFileRoute } from "@tanstack/react-router";
import HrHistory from "../../../pages/hr-dashboard/History";

export const Route = createFileRoute("/_protected/hr-dashboard/History")({
	component: HrHistory,
});
