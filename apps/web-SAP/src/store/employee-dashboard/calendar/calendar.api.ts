// calendar.api.ts
import { AxiosError } from "axios";
import { api } from "../../api/axios";

export type AttendanceCalendarEvent = {
	id: string;
	checkInTime: string;
	checkOutTime?: string;
	status: "PRESENT" | "LATE" | "ABSENT";
	workFromHome: boolean;
	notes?: string;
};

function handleError(err: unknown): never {
	if ((err as AxiosError)?.isAxiosError) {
		const e = err as AxiosError<{ message?: string }>;
		throw new Error(e.response?.data?.message || "API error");
	}
	throw new Error("Unknown error");
}

export const attendanceCalendarApi = {
	myCalendar: async ({
		year,
		month,
	}: {
		year: number;
		month: number;
	}): Promise<AttendanceCalendarEvent[]> => {
		try {
			const res = await api.get("/api/attendance/calendar/me", {
				params: { year, month }, // 🔥 backend must accept this
			});
			return res.data.data;
		} catch (err) {
			handleError(err);
		}
	},
};
