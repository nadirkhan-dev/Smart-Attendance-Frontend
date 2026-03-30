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

function ShiftPageHeaderSkeleton() {
	return (
		<>
			<div className="space-y-2" aria-busy="true">
				<Skeleton className="h-7 w-48" />
				<Skeleton className="h-4 w-64" />
			</div>

			<div className="flex flex-wrap gap-3" aria-busy="true">
				{Array.from({ length: 3 }).map((_, index) => (
					<Skeleton key={index} className="h-10 w-32 rounded-full" />
				))}
			</div>
		</>
	);
}

export default function Shifts() {
	const [activeTab, setActiveTab] = useState<ShiftsTabId>("myShift");
	const profileQuery = useProfileQuery();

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

	const showPageSkeleton = profileQuery.isLoading && !profileQuery.data;

	const renderActiveTab = () => {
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
				{showPageSkeleton ? (
					<ShiftPageHeaderSkeleton />
				) : (
					<>
						<div>
							<h2 className="text-xl font-semibold text-gray-900">
								Shift Management
							</h2>
							<p className="text-sm text-gray-600">
								View and manage your work shifts
							</p>
						</div>

						<ShiftTabs
							tabs={tabs}
							activeTab={activeTab}
							onChange={setActiveTab}
						/>
					</>
				)}

				{renderActiveTab()}
			</div>
		</div>
	);
}
