import { useState } from "react";
import { Calendar, Clock, FileText } from "lucide-react";
import Skeleton from "../../components/common/Skeleton";
import MyRequestsTab from "../../components/employee-dashboard/shifts/MyRequestsTab";
import MyShiftTab from "../../components/employee-dashboard/shifts/MyShiftTab";
import RequestShiftChangeTab from "../../components/employee-dashboard/shifts/RequestShiftChangeTab";
import ShiftTabs, {
	type ShiftTabConfig,
} from "../../components/employee-dashboard/shifts/ShiftTabs";
import type { ShiftsTabId } from "../../components/employee-dashboard/types/shifts.types";
import { useProfileQuery } from "../../store/employee-dashboard/profile/profile.store";
import {
	useAvailableShifts,
	useMyShiftRequests,
} from "../../store/employee-dashboard/shifts/shifts.store";

function ShiftTabsSkeleton() {
	return (
		<div className="border-b border-gray-200" aria-busy="true">
			<div className="flex gap-3 overflow-x-auto py-3">
				<Skeleton className="h-8 w-24 rounded-full" />
				<Skeleton className="h-8 w-32 rounded-full" />
				<Skeleton className="h-8 w-28 rounded-full" />
			</div>
		</div>
	);
}

function MyShiftTabSkeleton() {
	return (
		<div className="space-y-4" aria-busy="true">
			<div className="space-y-2">
				<Skeleton className="h-5 w-40" />
				<Skeleton className="h-4 w-56" />
			</div>

			<div className="rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
				<div className="flex items-start justify-between mb-4">
					<Skeleton className="h-8 w-44" />
					<Skeleton className="h-7 w-20 rounded-full" />
				</div>
				<div className="space-y-2">
					<Skeleton className="h-4 w-36" />
					<Skeleton className="h-4 w-40" />
				</div>
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
					{Array.from({ length: 4 }).map((_, index) => (
						<div key={index} className="bg-white rounded-xl p-4 shadow-sm">
							<Skeleton className="h-3 w-20" />
							<Skeleton className="mt-2 h-4 w-16" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

function RequestChangeTabSkeleton() {
	return (
		<div className="space-y-4" aria-busy="true">
			<div className="space-y-2">
				<Skeleton className="h-5 w-40" />
				<Skeleton className="h-4 w-64" />
			</div>

			<div className="bg-white border border-gray-200 rounded-xl p-4 space-y-2">
				<Skeleton className="h-3 w-20" />
				<Skeleton className="h-5 w-32" />
				<Skeleton className="h-4 w-40" />
			</div>

			<div className="space-y-3">
				<Skeleton className="h-4 w-28" />
				{Array.from({ length: 3 }).map((_, index) => (
					<div
						key={index}
						className="w-full bg-white border border-gray-200 rounded-xl p-4"
					>
						<div className="space-y-2">
							<Skeleton className="h-4 w-40" />
							<Skeleton className="h-3 w-56" />
						</div>
					</div>
				))}
			</div>

			<div className="space-y-2">
				<Skeleton className="h-4 w-28" />
				<Skeleton className="h-10 w-full rounded-xl" />
			</div>

			<div className="space-y-2">
				<Skeleton className="h-4 w-32" />
				<Skeleton className="h-28 w-full rounded-xl" />
			</div>
		</div>
	);
}

function MyRequestsTabSkeleton() {
	return (
		<div className="space-y-4" aria-busy="true">
			<div className="flex items-start justify-between gap-4">
				<div className="space-y-2">
					<Skeleton className="h-5 w-36" />
					<Skeleton className="h-4 w-52" />
				</div>
				<Skeleton className="h-10 w-28 rounded-xl" />
			</div>

			<div className="flex gap-2 flex-wrap">
				<Skeleton className="h-8 w-16 rounded-full" />
				<Skeleton className="h-8 w-24 rounded-full" />
				<Skeleton className="h-8 w-24 rounded-full" />
				<Skeleton className="h-8 w-24 rounded-full" />
			</div>

			<div className="space-y-3 py-4">
				{Array.from({ length: 3 }).map((_, index) => (
					<div
						key={index}
						className="rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 bg-white space-y-4"
					>
						<div className="flex items-start justify-between">
							<div className="flex items-center gap-3">
								<Skeleton className="w-9 h-9 rounded-full" />
								<div className="space-y-2">
									<Skeleton className="h-4 w-28" />
									<Skeleton className="h-3 w-40" />
								</div>
							</div>
							<Skeleton className="h-4 w-16" />
						</div>
						<div className="rounded-xl p-4 flex items-center gap-3">
							<div className="flex-1 space-y-2">
								<Skeleton className="h-3 w-12" />
								<Skeleton className="h-4 w-28" />
								<Skeleton className="h-3 w-24" />
							</div>
							<Skeleton className="h-4 w-4 rounded" />
							<div className="flex-1 space-y-2">
								<Skeleton className="h-3 w-10" />
								<Skeleton className="h-4 w-28" />
								<Skeleton className="h-3 w-24" />
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Skeleton className="h-4 w-40" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default function Shifts() {
	const [activeTab, setActiveTab] = useState<ShiftsTabId>("myShift");
	const profileQuery = useProfileQuery();
	const shiftsQuery = useAvailableShifts();
	const requestsQuery = useMyShiftRequests();

	const tabs = [
		{
			id: "myShift",
			label: "My Shift",
			icon: <Calendar className="w-4 h-4" />,
		},
		{
			id: "requestChange",
			label: "Request Change",
			icon: <FileText className="w-4 h-4" />,
		},
		{
			id: "myRequests",
			label: "My Requests",
			icon: <Clock className="w-4 h-4" />,
		},
	] satisfies ShiftTabConfig[];

	const isActiveTabLoading =
		activeTab === "myShift"
			? profileQuery.isLoading
			: activeTab === "requestChange"
				? profileQuery.isLoading || shiftsQuery.isLoading
				: requestsQuery.isLoading;

	const renderActiveTab = () => {
		if (isActiveTabLoading) {
			if (activeTab === "myShift") return <MyShiftTabSkeleton />;
			if (activeTab === "requestChange") return <RequestChangeTabSkeleton />;
			return <MyRequestsTabSkeleton />;
		}

		if (activeTab === "myShift") {
			return (
				<MyShiftTab
					onRequestShiftChange={() => setActiveTab("requestChange")}
				/>
			);
		}

		if (activeTab === "requestChange") {
			return (
				<RequestShiftChangeTab
					onCancel={() => setActiveTab("myShift")}
					onSubmitted={() => setActiveTab("myRequests")}
				/>
			);
		}

		return <MyRequestsTab onNewRequest={() => setActiveTab("requestChange")} />;
	};

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="space-y-6">
				<div>
					<h2 className="text-xl font-semibold text-gray-900">
						Shift Management
					</h2>
					<p className="text-sm text-gray-600">
						View and manage your work shifts
					</p>
				</div>

				{isActiveTabLoading ? (
					<ShiftTabsSkeleton />
				) : (
					<ShiftTabs
						tabs={tabs}
						activeTab={activeTab}
						onChange={setActiveTab}
					/>
				)}

				{renderActiveTab()}
			</div>
		</div>
	);
}
