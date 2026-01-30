import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";
import type {
	AttendanceRecord,
	UserRaw,
	AttendanceRecordRaw,
	MissingCheckoutRaw,
} from "../../components/hr-dashboard/types/attendanceTypes";

export const useAttendance = () => {
	return useQuery<AttendanceRecord[]>({
		queryKey: ["attendance-table"],
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
		queryFn: async () => {
			const [usersRes, attendanceRes, missingRes] = await Promise.all([
				api.get("/api/users"),
				api.get("/api/attendance"),
				api.get("/api/attendance/missing-checkouts"),
			]);

			const users: UserRaw[] = usersRes.data.data.data;
			const attendance: AttendanceRecordRaw[] = attendanceRes.data.data.data;
			const missing: MissingCheckoutRaw[] = missingRes.data.data?.data ?? [];

			const attendanceMap = new Map<string, AttendanceRecordRaw>();
			attendance.forEach((a) => attendanceMap.set(a.userId, a));

			const missingSet = new Set<string>(missing.map((m) => m.userId));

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

			return users.map((u): AttendanceRecord => {
				const a = attendanceMap.get(u.id);

				if (!a) {
					return {
						id: u.id,
						name: u.name,
						department: u.department,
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
						id: a.id,
						name: a.user.name,
						department: a.user.department,
						location: a.checkInLocation ?? "HQ",
						status: "Missing Checkout",
						checkInTime: a.checkInTime,
						checkOutTime: null,
						checkIn: formatTime(a.checkInTime),
						checkOut: "—",
						duration: "—",
					};
				}

				return {
					id: a.id,
					name: a.user.name,
					department: a.user.department,
					location: a.checkInLocation ?? "HQ",
					status: a.status === "LATE" ? "Late" : "Present",
					checkInTime: a.checkInTime,
					checkOutTime: a.checkOutTime,
					checkIn: formatTime(a.checkInTime),
					checkOut: formatTime(a.checkOutTime),
					duration: calcDuration(a.checkInTime, a.checkOutTime),
				};
			});
		},
	});
};
