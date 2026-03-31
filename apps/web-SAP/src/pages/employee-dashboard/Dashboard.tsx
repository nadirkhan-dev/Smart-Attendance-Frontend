import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AttendanceStatus from "../../components/employee-dashboard/dashboard/AttendanceStatus";
import StatsCards from "../../components/employee-dashboard/dashboard/StatsCards";
import RecentActivity from "../../components/employee-dashboard/dashboard/RecentActivity";

import { attendanceApi } from "../../store/employee-dashboard/attendance/attendance.api";
import { getMobileHomeStats } from "../../store/employee-dashboard/attendance/HomeStat.api";
import { normalizeAttendanceStatus } from "../../helpers/normalizeAttendance";

import { getCurrentLocation } from "../../helpers/getCurrentLocation";
import { getTimezone } from "../../helpers/timezone";
import { generateUUID } from "../../helpers/generateUUID";
import { normalizeHomeStats } from "../../helpers/normalizeHomeStats";
import { deriveRecentActivity } from "../../helpers/deriveRecentActivity";
import { deriveTodayBreakDuration } from "../../helpers/deriveTodayBreakDuration";
import { AttendanceStatusData } from "../../components/employee-dashboard/types/attendanceStatus";
import Skeleton from "../../components/common/Skeleton";
import { useProfileQuery } from "../../store/employee-dashboard/profile/profile.store";

type AttendanceStatusQuery = {
	ui: AttendanceStatusData;
	raw: any;
};

function AttendanceStatusSkeleton() {
	return (
		<div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
				<div className="space-y-2">
					<Skeleton className="h-5 w-40" />
					<Skeleton className="h-4 w-52" />
				</div>
				<div className="space-y-2 sm:text-right">
					<Skeleton className="h-4 w-28 sm:ml-auto" />
					<Skeleton className="h-7 w-32 sm:ml-auto" />
				</div>
			</div>

			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
				<div className="space-y-2">
					<Skeleton className="h-6 w-36" />
					<Skeleton className="h-4 w-40" />
				</div>

				<div className="flex flex-col min-[425px]:flex-row gap-2 w-full sm:w-auto">
					<Skeleton className="h-10 w-full sm:w-28 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-28 rounded-lg" />
				</div>
			</div>

			<div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
				<Skeleton className="h-4 w-40" />
				<Skeleton className="h-4 w-32" />
			</div>
		</div>
	);
}

function StatsCardsSkeleton() {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
			{Array.from({ length: 4 }).map((_, index) => (
				<div
					key={index}
					className="bg-white rounded-xl px-4 py-4 sm:py-6 shadow-sm"
				>
					<div className="flex items-center justify-between mb-2">
						<Skeleton className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg" />
						<Skeleton className="h-3 w-16 rounded-full" />
					</div>
					<Skeleton className="h-4 w-28 mt-4" />
					<Skeleton className="h-7 w-20 mt-4" />
				</div>
			))}
		</div>
	);
}

function RecentActivitySkeleton() {
	return (
		<div className="rounded-2xl border border-slate-200/60 bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
			<div className="flex items-start sm:items-center justify-between mb-4 gap-2">
				<div className="space-y-2">
					<Skeleton className="h-5 w-36" />
					<Skeleton className="h-4 w-40" />
				</div>
				<Skeleton className="h-8 w-24 rounded-full" />
			</div>

			<div className="space-y-3">
				{Array.from({ length: 4 }).map((_, index) => (
					<div
						key={index}
						className="rounded-2xl border border-slate-200/60 bg-linear-to-br from-white to-slate-50/60 p-3 sm:p-4 shadow-sm ring-1 ring-black/5"
					>
						<div className="flex justify-between items-center gap-3">
							<div className="flex gap-3">
								<Skeleton className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl" />
								<div className="space-y-2">
									<Skeleton className="h-3 w-28" />
									<Skeleton className="h-4 w-40" />
								</div>
							</div>
							<div className="flex flex-col gap-2 items-center sm:flex-row sm:items-center sm:justify-end">
								<Skeleton className="h-4 w-20" />
								<Skeleton className="h-6 w-16 rounded-full" />
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

function DashboardSkeleton() {
	return (
		<div className="space-y-6" aria-busy="true">
			<AttendanceStatusSkeleton />
			<StatsCardsSkeleton />
			<RecentActivitySkeleton />
		</div>
	);
}

export default function Dashboard() {
	const qc = useQueryClient();
	const profileQuery = useProfileQuery();

	const statusQuery = useQuery<any, Error, AttendanceStatusQuery>({
		queryKey: ["attendance-status"],
		queryFn: attendanceApi.statusMe,
		select: (api) => ({
			ui: normalizeAttendanceStatus(api),
			raw: api,
		}),
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});

	const statsQuery = useQuery({
		queryKey: ["mobile-home-stats"],
		queryFn: getMobileHomeStats,
		select: normalizeHomeStats,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});

	const getPayload = async () => {
		try {
			const geo = await getCurrentLocation();
			return {
				locationId: generateUUID(),
				location: "Main Office",
				lat: geo.lat,
				lng: geo.lng,
				timezone: getTimezone(),
			};
		} catch {
			return {
				locationId: generateUUID(),
				location: "Unknown",
				lat: null,
				lng: null,
				timezone: getTimezone(),
			};
		}
	};

	const refresh = async () => {
		await qc.invalidateQueries({ queryKey: ["attendance-status"] });
		await qc.invalidateQueries({ queryKey: ["mobile-home-stats"] });

		await qc.refetchQueries({
			queryKey: ["attendance-status"],
			type: "active",
		});
		await qc.refetchQueries({
			queryKey: ["mobile-home-stats"],
			type: "active",
		});
	};

	const checkInMutation = useMutation({
		mutationFn: attendanceApi.checkIn,
		onSuccess: refresh,
	});

	const stepInMutation = useMutation({
		mutationFn: attendanceApi.stepIn,
		onSuccess: refresh,
	});

	const stepOutMutation = useMutation({
		mutationFn: attendanceApi.stepOut,
		onSuccess: refresh,
	});

	const checkOutMutation = useMutation({
		mutationFn: attendanceApi.checkOut,
		onSuccess: refresh,
	});

	if (statusQuery.isLoading || statsQuery.isLoading)
		return <DashboardSkeleton />;
	if (!statusQuery.data || !statsQuery.data)
		return (
			<div className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-600">
				Unable to load dashboard right now.
			</div>
		);
	const logs = deriveRecentActivity(statusQuery.data.raw);
	const stepOutDuration = deriveTodayBreakDuration(statusQuery.data.raw);

	return (
		<div className="space-y-6  ">
			<AttendanceStatus
				data={statusQuery.data.ui}
				shiftStartTime={profileQuery.data?.shift?.startTime ?? undefined}
				shiftTimeLabel={
					profileQuery.data?.shift?.startTime &&
					profileQuery.data?.shift?.endTime
						? `${profileQuery.data.shift.startTime} - ${profileQuery.data.shift.endTime}`
						: undefined
				}
				onCheckIn={async () => {
					const payload = await getPayload();
					checkInMutation.mutate(payload);
				}}
				onStepIn={() => stepInMutation.mutate()}
				onStepOut={() => stepOutMutation.mutate()}
				onCheckOut={() => checkOutMutation.mutate()}
			/>

			<StatsCards stats={statsQuery.data} stepOutDuration={stepOutDuration} />

			<RecentActivity logs={logs} />
		</div>
	);
}
