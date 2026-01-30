import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";
import type {
	DashboardData,
	DashboardStats,
	AttendanceData,
	HrTrend,
	HrLateArrival,
} from "../../components/hr-dashboard/types/dashboard";

interface HrSummaryAPI {
	checkedInTodayCount: number;
	checkedInTodayEmployees: any[];
	lateArrivalsCount: number;
	lateArrivalEmployees: any[];
	missingCheckouts: number;
	remoteWorkers: number;
	totalEmployees: number;
	departmentStats: Array<{ department: string; count: number }>;
	pendingWFHRequests: number;
	timestamp: string;
}

export const useHrDashboard = (period: "week" | "month") =>
	useQuery({
		queryKey: ["hr-dashboard", period],

		queryFn: async (): Promise<DashboardData> => {
			const summaryRes = await api.get(`/api/dashboard/hr/summary`);
			const summary: HrSummaryAPI = summaryRes.data.data;

			const recentCheckIns = summary.checkedInTodayEmployees.map((u) => ({
				id: u.attendanceId,
				name: u.name,
				department: u.department,
				time: new Date(u.checkInTime).toLocaleTimeString([], {
					hour: "2-digit",
					minute: "2-digit",
				}),
			}));

			const lateArrivals: HrLateArrival[] = summary.lateArrivalEmployees.map(
				(u) => ({
					id: u.attendanceId,
					name: u.name,
					department: u.department,
					time: new Date(u.checkInTime).toLocaleTimeString([], {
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

			const trendsRes = await api.get(
				`/api/dashboard/hr/trends?type=${period}`
			);

			const trends: HrTrend[] = trendsRes.data.data?.trends ?? [];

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
