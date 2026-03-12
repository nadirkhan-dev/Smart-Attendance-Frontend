import { createFileRoute } from "@tanstack/react-router";
import BasicInfo from "../pages/BasicInfo";

export const Route = createFileRoute("/basic-info")({
	component: BasicInfo,
});
