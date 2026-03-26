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
	userId: string;
	name: string;
	department: string;
	location: string;
	status: "Present" | "Absent" | "Late" | "Missing Checkout";
	checkIn?: string;
	checkOut?: string;
	duration?: string;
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

				if (!a) {
					return {
						id: u.id,
						userId: u.id,
						name: u.name,
						department: u.department,
						location: "-",
						status: "Absent",
						checkIn: "—",
						checkOut: "—",
						duration: "—",
					};
				}

				if (missingSet.has(u.id)) {
					return {
						id: a.id,
						userId: u.id,
						name: a.user.name,
						department: a.user.department,
						location: a.checkInLocation ?? "HQ",
						status: "Missing Checkout",
						checkIn: formatTime(a.checkInTime),
						checkOut: "—",
						duration: "—",
					};
				}

				return {
					id: a.id,
					userId: u.id,
					name: a.user.name,
					department: a.user.department,
					location: a.checkInLocation ?? "HQ",
					status: a.status === "LATE" ? "Late" : "Present",
					checkIn: formatTime(a.checkInTime),
					checkOut: formatTime(a.checkOutTime),
					duration: calcDuration(a.checkInTime, a.checkOutTime),
				};
			});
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
