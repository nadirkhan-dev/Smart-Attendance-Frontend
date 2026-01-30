export type AttendanceCalendarRaw = {
	id: string;
	checkInTime?: string | null;
	checkOutTime?: string | null;
	status: "PRESENT" | "LATE" | "ABSENT";
	workFromHome: boolean;
	notes?: string | null;
};
export type AttendanceDay = {
	date: string;
	status: "on-time" | "late" | "wfh" | "absent";
	checkIn: string;
	checkOut?: string;
	dailyReport?: string;
};

export type CalendarEvent = {
	id: string;
	title: string;
	start: string;
	end: string;
	allDay?: boolean;
	description?: string;
};

export type CreateCalendarEventRequest = {
	title: string;
	start: string;
	end: string;
	allDay?: boolean;
	description?: string;
};

export type UpdateCalendarEventRequest = Partial<CreateCalendarEventRequest>;
