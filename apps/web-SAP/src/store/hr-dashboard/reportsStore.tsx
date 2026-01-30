import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";
import {
    ReportsData,
    ReportStats,
    WeeklyBreakdown,
    DepartmentDistribution,
    KeyInsight,
} from "../../components/hr-dashboard/types/reportsTypes";

export const useReportsStore = () => {
    const query = useQuery<ReportsData>({
        queryKey: ["hr-reports"],
        staleTime: 1000 * 60 * 5,
        gcTime: 1000 * 60 * 30,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        queryFn: async () => {
            const attendanceRes = await api.get("/api/reports/attendance");
            const attendanceData = attendanceRes.data?.data?.data || [];

            const weeklyBreakdown: WeeklyBreakdown[] = attendanceData.map(
                (item: any) => ({
                    day: item.user.name,
                    present: item.presentDays || 0,
                    late: item.lateDays || 0,
                    absent: item.absentDays || 0,
                })
            );

            const departmentDistribution: DepartmentDistribution[] =
                attendanceData.reduce((acc: DepartmentDistribution[], curr: any) => {
                    const dept = curr.user.department || "Unknown";
                    const found = acc.find((d) => d.department === dept);

                    if (found) found.count += 1;
                    else {
                        acc.push({
                            department: dept,
                            count: 1,
                            color:
                                "#" + Math.floor(Math.random() * 16777215).toString(16),
                        });
                    }
                    return acc;
                }, []);

            // 2️⃣ Performance
            const perfRes = await api.get("/api/reports/performance");
            const perfData = perfRes.data?.data?.metrics || {};

            const stats: ReportStats = {
                averageAttendance: perfData.onTimeRate || 0,
                averageAttendanceChange: perfData.onTimeRateChange || 0,
                punctualityRate: perfData.onTimeRate || 0,
                punctualityChange: perfData.lateArrivalRateChange || 0,
                remoteWorkers: perfData.wfhRate || 0,
                remoteChange: perfData.wfhRateChange || 0,
                avgHoursPerWeek: perfData.avgHours || 0,
                hoursChange: perfData.avgHoursChange || 0,
            };

            // 3️⃣ Key Insights
            const keyRes = await api.get("/api/reports/key-insights");
            const keyInsights: KeyInsight[] =
                (keyRes.data?.data?.topDepartments || []).map((d: any) => ({
                    title: d.department,
                    value: `${d.onTimeRate}%`,
                    subtitle: `${d.total} employees, ${d.late} late`,
                }));

            return {
                stats,
                weeklyBreakdown,
                departmentDistribution,
                keyInsights,
            };
        },
    });

    return {
        data: query.data ?? null,
        loading: query.isLoading,
        fetchReports: query.refetch, // keep same name
    };
};
