import { createFileRoute } from "@tanstack/react-router";
import WFHRequests from "../../../pages/employee-dashboard/WFHRequests";

export const Route = createFileRoute(
	"/_protected/employee-dashboard/wfh-requests"
)({
	component: WFHRequests,
});
