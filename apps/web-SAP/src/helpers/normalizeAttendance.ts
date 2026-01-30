import { AttendanceStatusData } from "../components/employee-dashboard/types/attendanceStatus";

export function normalizeAttendanceStatus(api: any): AttendanceStatusData {
	return {
		attendanceStatus: api?.checkedOut
			? "checked-out"
			: api?.checkedIn
				? "checked-in"
				: "not-started",

		checkInTime: api?.checkInTime ?? undefined,
		location: api?.checkInLocation ?? "Main Office",
		isSteppedOut: Boolean(api?.isSteppedOut),
	};
}
