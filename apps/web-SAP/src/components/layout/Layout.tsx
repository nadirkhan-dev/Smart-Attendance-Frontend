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
		<div className="w-full max-w-[1600px] mx-auto space-y-4" aria-busy="true">
			<div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
				<div className="flex items-center justify-between gap-3">
					<div className="space-y-2">
						<Skeleton className="h-6 w-40" />
						<Skeleton className="h-4 w-64" />
					</div>
					<Skeleton className="h-10 w-32 rounded-lg" />
				</div>
			</div>

			<div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-sm">
				<div className="space-y-3">
					<Skeleton className="h-4 w-72" />
					<Skeleton className="h-4 w-80" />
					<Skeleton className="h-4 w-64" />
				</div>
				<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
					{Array.from({ length: 6 }).map((_, index) => (
						<div key={index} className="rounded-xl border border-gray-200 p-4">
							<Skeleton className="h-4 w-32" />
							<Skeleton className="mt-3 h-3 w-52" />
							<Skeleton className="mt-2 h-3 w-40" />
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

	return (
		<div className="flex">
			<Sidebar />

			<div
				className={`
          flex-1 transition-all duration-300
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
