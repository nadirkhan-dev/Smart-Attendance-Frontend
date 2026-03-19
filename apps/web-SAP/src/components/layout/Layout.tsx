import { Outlet, useRouterState } from "@tanstack/react-router";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Suspense } from "react";
import Skeleton from "../common/Skeleton";
import { HrDashboardSettingsSkeleton } from "../hr-dashboard/skeletons/HrDashboardSkeletons";

function RouteFallback() {
	const pathname = useRouterState({
		select: (s) => s.location.pathname,
	});

	if (pathname === "/hr-dashboard/settings")
		return <HrDashboardSettingsSkeleton />;

	return (
		<div className="w-full max-w-[1600px] mx-auto space-y-6" aria-busy="true">
			<div className="space-y-2">
				<Skeleton className="h-6 w-44" />
				<Skeleton className="h-4 w-64" />
			</div>

			<div className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
				<Skeleton className="h-11 w-full rounded-xl" />
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
					{Array.from({ length: 6 }).map((_, index) => (
						<div
							key={index}
							className="rounded-2xl border border-gray-200 bg-white p-4"
						>
							<div className="flex items-center gap-3">
								<Skeleton className="h-10 w-10 rounded-full shrink-0" />
								<div className="min-w-0 flex-1 space-y-2">
									<Skeleton className="h-4 w-44 max-w-full" />
									<Skeleton className="h-3 w-28" />
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default function Layout() {
	const isNavigating = useRouterState({
		select: (s) => s.status === "pending",
	});

	const pathname = useRouterState({
		select: (s) => s.location.pathname,
	});

	const isHrSettings = pathname === "/hr-dashboard/settings";

	return (
		<div className="flex h-screen overflow-hidden">
			<Sidebar />

			<div
				className={`
          flex-1 min-w-0 flex flex-col transition-all duration-300
        `}
			>
				<Navbar />
				<main
					className={`flex-1 bg-gray-50 ${
						isHrSettings ? "overflow-hidden" : "overflow-y-auto"
					}`}
				>
					<div className="p-4 sm:p-6 h-full min-h-0">
						{isNavigating ? (
							<RouteFallback />
						) : (
							<Suspense fallback={<RouteFallback />}>
								<Outlet />
							</Suspense>
						)}
					</div>
				</main>
			</div>
		</div>
	);
}
