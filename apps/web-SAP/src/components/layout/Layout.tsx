import { Outlet, useRouter, useRouterState } from "@tanstack/react-router";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Suspense, useEffect, useState } from "react";
import Skeleton from "../common/Skeleton";
import { useAuthStore } from "../../store/auth/auth.store";
import SessionExpiryManager from "./SessionExpiryManager";
import {
	HrDashboardAttendanceSkeleton,
	HrDashboardDashboardSkeleton,
	HrDashboardEmployeesSkeleton,
	HrDashboardHistorySkeleton,
	HrDashboardReportsSkeleton,
	HrDashboardRequestsSkeleton,
	HrDashboardSettingsSkeleton,
	HrDashboardShiftsSkeleton,
} from "../hr-dashboard/skeletons/HrDashboardSkeletons";

const NAV_FALLBACK_DELAY_MS = 0;

function RouteFallback() {
	const pathname = useRouterState({
		select: (s) => {
			const state = s as unknown as {
				location: { pathname: string };
				pendingLocation?: { pathname?: string } | null;
			};
			return state.pendingLocation?.pathname ?? state.location.pathname;
		},
	});

	if (pathname === "/hr-dashboard") return <HrDashboardDashboardSkeleton />;
	if (pathname === "/hr-dashboard/employees")
		return <HrDashboardEmployeesSkeleton />;
	if (pathname === "/hr-dashboard/shifts") return <HrDashboardShiftsSkeleton />;
	if (pathname === "/hr-dashboard/attendance")
		return <HrDashboardAttendanceSkeleton />;
	if (
		pathname === "/hr-dashboard/History" ||
		pathname === "/hr-dashboard/history"
	)
		return <HrDashboardHistorySkeleton />;
	if (pathname === "/hr-dashboard/requests")
		return <HrDashboardRequestsSkeleton />;
	if (pathname === "/hr-dashboard/reports")
		return <HrDashboardReportsSkeleton />;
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
	const router = useRouter();
	const accessToken = useAuthStore((s) => s.accessToken);

	const isNavigating = useRouterState({
		select: (s) => s.status === "pending",
	});

	const [showNavigationFallback, setShowNavigationFallback] = useState(false);

	useEffect(() => {
		if (!isNavigating) {
			setShowNavigationFallback(false);
			return;
		}

		if (NAV_FALLBACK_DELAY_MS <= 0) {
			setShowNavigationFallback(true);
			return;
		}

		const timeout = window.setTimeout(() => {
			setShowNavigationFallback(true);
		}, NAV_FALLBACK_DELAY_MS);

		return () => window.clearTimeout(timeout);
	}, [isNavigating]);

	const pathname = useRouterState({
		select: (s) => s.location.pathname,
	});

	useEffect(() => {
		// If the session is cleared while already inside protected routes,
		// ensure we immediately redirect to login.
		if (!accessToken) {
			(async () => {
				try {
					await router.navigate({ to: "/login", replace: true });
				} catch {
					window.location.replace("/login");
				}
			})();
		}
	}, [accessToken, router]);

	const isHrSettings = pathname === "/hr-dashboard/settings";

	return (
		<div className="flex h-screen overflow-hidden">
			<SessionExpiryManager />
			<Sidebar />

			<div
				className={`
          flex-1 min-w-0 flex flex-col transition-all duration-300
        `}
			>
				<Navbar />
				<main
					className={`flex-1 bg-gray-50 ${
						isHrSettings
							? "overflow-hidden"
							: "overflow-y-auto overflow-x-hidden"
					}`}
				>
					<div className="p-4 sm:p-6 h-full min-h-0">
						{showNavigationFallback ? (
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
