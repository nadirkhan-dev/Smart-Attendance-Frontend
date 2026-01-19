import axios, { AxiosError } from "axios";
import { ApiError } from "../../auth/auth.api";

export type AttendanceCalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  allDay?: boolean;
  description?: string;
};

/* =========================
   Error handler
========================= */
function handleError(err: unknown): never {
  // Already our custom ApiError
  if (err instanceof ApiError) throw err;

  // Axios error
  if (axios.isAxiosError(err)) {
    const axiosErr = err as AxiosError; // explicitly cast for TS
    const status = axiosErr.response?.status ?? 500;
    const data = axiosErr.response?.data ?? axiosErr.message;
    throw new ApiError(status, data);
  }

  // Standard JS Error
  if (err instanceof Error) throw err;

  // fallback unknown
  throw new Error("Unknown error occurred");
}

/* =========================
   Calendar API
========================= */
import { api } from "../../api/axios";

export const attendanceCalendarApi = {
  myCalendar: async (): Promise<AttendanceCalendarEvent[]> => {
    try {
      const res = await api.get<AttendanceCalendarEvent[]>("/api/attendance/calendar/me");
      return res.data;
    } catch (err: unknown) {
      handleError(err);
    }
  },

  employeeCalendar: async (employeeId: string): Promise<AttendanceCalendarEvent[]> => {
    try {
      const res = await api.get<AttendanceCalendarEvent[]>(`/api/attendance/calendar/${employeeId}`);
      return res.data;
    } catch (err: unknown) {
      handleError(err);
    }
  },
};
