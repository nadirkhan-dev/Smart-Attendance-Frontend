import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";
import type {
	DashboardData,
	DashboardStats,
	AttendanceData,
	HrTrend,
	HrLateArrival,
} from "../../components/hr-dashboard/types/dashboard";

type ApiResponse<T> = { data: T };

type SummaryEmployee = {
	attendanceId: string;
	name: string;
	department: string;
	checkInTime: string;
};

interface HrSummaryAPI {
	checkedInTodayCount: number;
	checkedInTodayEmployees: SummaryEmployee[];
	lateArrivalsCount: number;
	lateArrivalEmployees: SummaryEmployee[];
	missingCheckouts: number;
	remoteWorkers: number;
	totalEmployees: number;
	departmentStats: Array<{ department: string; count: number }>;
	pendingWFHRequests: number;
	timestamp: string;
}

export const useHrDashboard = (period: "week" | "month", enabled = true) =>
	useQuery({
		queryKey: ["hr-dashboard", period],
		enabled,

		queryFn: async (): Promise<DashboardData> => {
			const summaryResponse = await api.get<ApiResponse<HrSummaryAPI>>(
				`/api/dashboard/hr/summary`
			);
			const summary = summaryResponse.data.data;

			const recentCheckIns = summary.checkedInTodayEmployees.map(
				(employee) => ({
					id: employee.attendanceId,
					name: employee.name,
					department: employee.department,
					time: new Date(employee.checkInTime).toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit",
					}),
				})
			);

			const lateArrivals: HrLateArrival[] = summary.lateArrivalEmployees.map(
				(employee) => ({
					id: employee.attendanceId,
					name: employee.name,
					department: employee.department,
					time: new Date(employee.checkInTime).toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit",
					}),
				})
			);

			const stats: DashboardStats = {
				totalEmployees: summary.totalEmployees,
				checkedIn: summary.checkedInTodayCount,
				absentToday: summary.totalEmployees - summary.checkedInTodayCount,
				lateArrivals: summary.lateArrivalsCount,
				totalEmployeesChange: 0,
				checkedInPercent: summary.totalEmployees
					? Math.round(
							(summary.checkedInTodayCount / summary.totalEmployees) * 100
						)
					: 0,
				absentChange: 0,
				lateChange: 0,
			};

			const trendsResponse = await api.get<ApiResponse<{ trends?: HrTrend[] }>>(
				`/api/dashboard/hr/trends?type=${period}`
			);

			const trends: HrTrend[] = trendsResponse.data.data?.trends ?? [];

			const weeklyAttendance: AttendanceData[] = trends.map((t) => ({
				day: new Date(t.date).toLocaleDateString("en-US", {
					weekday: "short",
				}),
				attendance: (t.present ?? 0) + (t.late ?? 0),
			}));

			return {
				stats,
				weeklyAttendance,
				lateArrivals,
				recentCheckIns,
			};
		},
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});
