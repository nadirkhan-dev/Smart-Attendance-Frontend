import type { HomeStats } from "../components/employee-dashboard/types/attendanceStatus";

export function normalizeHomeStats(api: any): HomeStats {
  const formatHM = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  return {
    daysPresent: {
      current: api.daysPresent,
      total: api.totalDays,
    },
    totalHours: {
      value: formatHM(api.totalHours),
    },
    todayHours: {
      value: formatHM(api.todayHours),
    },
    averagePerDay: {
      value: formatHM(api.averageHours),
    },
  };
}
