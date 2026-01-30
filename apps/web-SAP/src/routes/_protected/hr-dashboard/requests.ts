import { createFileRoute } from "@tanstack/react-router";
import HrRequests from "../../../pages/hr-dashboard/Requests";

export const Route = createFileRoute("/_protected/hr-dashboard/requests")({
  component: HrRequests,
});
