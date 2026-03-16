import { Outlet, useRouterState } from "@tanstack/react-router";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useSidebarStore } from "../../store/sidebar.store";
import { Suspense } from "react";
import Loader from "../common/Loader";
import { HrDashboardSettingsSkeleton } from "../hr-dashboard/skeletons/HrDashboardSkeletons";

function RouteFallback() {
	const pathname = useRouterState({
		select: (s) => s.location.pathname,
	});

	if (pathname === "/hr-dashboard/settings")
		return <HrDashboardSettingsSkeleton />;

	return <Loader />;
}

export default function Layout() {
	const { isExpanded } = useSidebarStore();
	const isNavigating = useRouterState({
		select: (s) => s.status === "pending",
	});

	return (
		<div className="flex">
			<Sidebar />

			<div
				className={`
          flex-1 transition-all duration-300
          ml-0
          md:ml-20
          ${isExpanded ? "md:ml-64" : ""}
          lg:ml-64
        `}
			>
				<Navbar />
				<main className="p-4 sm:p-6 bg-gray-50 min-h-screen">
					{isNavigating ? (
						<RouteFallback />
					) : (
						<Suspense fallback={<RouteFallback />}>
							<Outlet />
						</Suspense>
					)}
				</main>
			</div>
		</div>
	);
}
