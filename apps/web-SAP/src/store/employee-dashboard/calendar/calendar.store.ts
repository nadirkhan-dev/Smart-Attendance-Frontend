// calendar.store.ts
import { useQuery } from "@tanstack/react-query";
import { attendanceCalendarApi } from "./calendar.api";
import type { AttendanceCalendarEvent } from "./calendar.api";

export const useAttendanceCalendar = (year: number, month: number) => {
	return useQuery<AttendanceCalendarEvent[]>({
		queryKey: ["attendance-calendar", year, month],
		queryFn: () => attendanceCalendarApi.myCalendar({ year, month }),
		staleTime: 1000 * 60 * 60,
		gcTime: 1000 * 60 * 60 * 6,
		refetchOnWindowFocus: false,
	});
};
