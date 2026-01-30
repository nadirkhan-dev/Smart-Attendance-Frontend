import { api } from "../../api/axios";
import { MobileHomeStats } from "../../../components/employee-dashboard/types/attendanceStatus";

export const getMobileHomeStats = async (): Promise<MobileHomeStats> => {
  const res = await api.get("/api/mobile/home");
  const s = res.data.data.summary;

  return {
    daysPresent: s.monthlyStats.presentDays,
    totalDays: new Date().getDate(),
    totalHours: s.monthlyStats.totalHours,
    todayHours: s.hoursToday.hours + s.hoursToday.minutes / 60,
    averageHours: s.monthlyStats.averageHoursPerDay,
  };
};
