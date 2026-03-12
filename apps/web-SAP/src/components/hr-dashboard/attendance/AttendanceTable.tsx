import type { Column } from "../../common/Table";
import type { AttendanceRecord } from "../types/attendanceTypes";
import { Clock, MapPin } from "lucide-react";

const statusConfig: Record<
	AttendanceRecord["status"],
	{ label: string; color: string }
> = {
	Present: { label: "Present", color: "bg-teal-100 text-teal-700" },
	Late: { label: "Late", color: "bg-orange-100 text-orange-700" },
	Absent: { label: "Absent", color: "bg-gray-100 text-gray-700" },
	"Missing Checkout": {
		label: "Missing Checkout",
		color: "bg-yellow-100 text-yellow-800",
	},
	Remote: { label: "Remote", color: "bg-blue-100 text-blue-700" },
};

export const attendanceColumns: Column<AttendanceRecord>[] = [
	{
		key: "name",
		header: "Employee",
		render: (item) => (
			<div className="flex items-center gap-3">
				<div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
					<span className="text-xs font-medium text-gray-600">
						{item.name
							.split(" ")
							.map((n) => n[0])
							.join("")}
					</span>
				</div>
				<div>
					<p className="font-medium text-gray-900">{item.name}</p>
					<p className="text-xs text-gray-500">{item.id}</p>
				</div>
			</div>
		),
	},
	{
		key: "department",
		header: "Department",
		render: (item) => <span className="text-gray-700">{item.department}</span>,
	},
	{
		key: "checkIn",
		header: "Check In",
		render: (item) =>
			item.checkIn !== "-" ? (
				<div className="flex items-center gap-2">
					<Clock className="w-4 h-4 text-gray-400" />
					{item.checkIn}
				</div>
			) : (
				<span className="text-gray-400">—</span>
			),
	},
	{
		key: "checkOut",
		header: "Check Out",
		render: (item) =>
			item.checkOut !== "-" ? (
				<div className="flex items-center gap-2">
					<Clock className="w-4 h-4 text-gray-400" />
					{item.checkOut}
				</div>
			) : (
				<span className="text-gray-400">—</span>
			),
	},
	{
		key: "duration",
		header: "Duration",
		render: (item) => <span className="text-gray-700">{item.duration}</span>,
	},
	{
		key: "location",
		header: "Location",
		render: (item) => (
			<div className="flex items-center gap-2">
				<MapPin className="w-4 h-4 text-gray-400" />
				<span className="text-gray-700">{item.location}</span>
			</div>
		),
	},
	{
		key: "status",
		header: "Status",
		render: (item) => (
			<span
				className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusConfig[item.status].color}`}
			>
				{statusConfig[item.status].label}
			</span>
		),
	},
];
