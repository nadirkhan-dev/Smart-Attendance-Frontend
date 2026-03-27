import {
	useMutation,
	useQuery,
	useQueryClient,
	UseMutationResult,
} from "@tanstack/react-query";
import { api } from "../api/axios";

// AttendanceRecord type
export interface AttendanceRecord {
	id: string;
	name: string;
	department: string | null;
	location: string;
	status: "Present" | "Absent" | "Late" | "Missing Checkout" | "Remote";
	checkInTime: string | null;
	checkOutTime: string | null;
	checkIn: string;
	checkOut: string;
	duration: string;
}

export interface BulkUpdatePayload {
	updates: {
		id: string;
		data: {
			department?: string;
			location?: string;
			status?: string;
		};
	}[];
}

// Attendance query hook
export const useAttendance = () => {
	return useQuery<AttendanceRecord[]>({
		queryKey: ["attendance-table"],
		staleTime: 1000 * 60 * 5,
		// Avoid noisy re-fetches while the user is interacting with the page.
		refetchOnWindowFocus: false,
		refetchOnMount: false,
		retry: 1,
		queryFn: async () => {
			const [usersRes, attendanceRes, missingRes] = await Promise.all([
				api.get("/api/users"),
				api.get("/api/attendance"),
				api.get("/api/attendance/missing-checkouts"),
			]);

			const users = usersRes.data.data.data;
			const attendance = attendanceRes.data.data.data;
			const missing = missingRes.data.data?.data ?? [];

			const attendanceMap = new Map<string, any>();
			attendance.forEach((a: any) => attendanceMap.set(a.userId, a));
			const missingSet = new Set<string>(missing.map((m: any) => m.userId));

			const formatTime = (t: string | null) =>
				t
					? new Date(t).toLocaleTimeString([], {
							hour: "2-digit",
							minute: "2-digit",
						})
					: "—";

			const calcDuration = (inT: string | null, outT: string | null) => {
				if (!inT || !outT) return "—";
				const diff = new Date(outT).getTime() - new Date(inT).getTime();
				const h = Math.floor(diff / 3600000);
				const m = Math.floor((diff % 3600000) / 60000);
				return `${h}h ${m}m`;
			};

			return users.map((u: any): AttendanceRecord => {
				const a = attendanceMap.get(u.id);
				const userId = String(u.id);

				if (!a) {
					return {
						id: userId,
						name: u.name,
						department: u.department ?? null,
						location: "-",
						status: "Absent",
						checkInTime: null,
						checkOutTime: null,
						checkIn: "—",
						checkOut: "—",
						duration: "—",
					};
				}

				if (missingSet.has(u.id)) {
					return {
						id: userId,
						name: a.user.name,
						department: a.user.department ?? null,
						location: a.checkInLocation ?? "HQ",
						status: "Missing Checkout",
						checkInTime: a.checkInTime ?? null,
						checkOutTime: a.checkOutTime ?? null,
						checkIn: formatTime(a.checkInTime),
						checkOut: "—",
						duration: "—",
					};
				}

				const isRemote = Boolean(
					a.workFromHome ?? a.workFromhome ?? a.isRemote ?? a.remote
				);

				return {
					id: userId,
					name: a.user.name,
					department: a.user.department ?? null,
					location: a.checkInLocation ?? "HQ",
					status: isRemote
						? "Remote"
						: a.status === "LATE"
							? "Late"
							: "Present",
					checkInTime: a.checkInTime ?? null,
					checkOutTime: a.checkOutTime ?? null,
					checkIn: formatTime(a.checkInTime),
					checkOut: formatTime(a.checkOutTime),
					duration: calcDuration(a.checkInTime, a.checkOutTime),
				};
			});
		},
	});
};

export type AttendanceCalendarEvent = {
	id: string;
	checkInTime?: string | null;
	checkOutTime?: string | null;
	status?: "PRESENT" | "LATE" | "ABSENT";
	workFromHome?: boolean;
	notes?: string;
	// backend may include locations
	checkInLocation?: string | null;
	checkOutLocation?: string | null;
	// backend may include a date field for ABSENT days
	date?: string;
};

export const useEmployeeAttendanceCalendar = (
	employeeId: string,
	year: number,
	month: number
) => {
	return useQuery<AttendanceCalendarEvent[]>({
		queryKey: ["attendance-calendar", employeeId, year, month],
		enabled: Boolean(employeeId),
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		queryFn: async () => {
			const res = await api.get(`/api/attendance/calendar/${employeeId}`, {
				params: { year, month },
			});

			const raw = res.data as any;
			const payload =
				raw?.data?.data ?? raw?.data ?? raw?.data?.data?.data ?? raw;
			return Array.isArray(payload)
				? (payload as AttendanceCalendarEvent[])
				: [];
		},
	});
};

// Bulk update mutation hook
export const useBulkUpdateAttendance = (): UseMutationResult<
	any,
	unknown,
	BulkUpdatePayload
> => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: async (payload: BulkUpdatePayload) => {
			const res = await api.post("/api/users/bulk-update", payload);
			return res.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["attendance-table"] });
		},
	});
};
