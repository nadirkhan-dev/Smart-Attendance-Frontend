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
		render: (item) => {
			const status = item.status;
			const cfg = statusConfig[status];

			return (
				<div className="flex items-start justify-between gap-3">
					<div className="flex min-w-0 items-center gap-3">
						<div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
							<span className="text-xs font-medium text-gray-600">
								{item.name
									.split(" ")
									.map((n) => n[0])
									.join("")}
							</span>
						</div>
						<div className="min-w-0">
							<p
								className="truncate font-medium text-gray-900"
								title={item.name}
							>
								{item.name}
							</p>
							<p
								className="truncate font-mono text-xs text-gray-500"
								title={item.id}
							>
								{item.id}
							</p>
						</div>
					</div>

					<span
						className={`md:hidden inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${cfg.color}`}
					>
						{cfg.label}
					</span>
				</div>
			);
		},
	},
	{
		key: "department",
		header: "Department",
		render: (item) => <span className="text-gray-700">{item.department}</span>,
	},
	{
		key: "checkIn",
		header: "Check In",
		hideHeaderOnMobile: true,
		render: (item) => {
			const checkInValue =
				item.checkIn !== "-" ? (
					<div className="flex items-center gap-2">
						<Clock className="w-4 h-4 text-gray-400" />
						{item.checkIn}
					</div>
				) : (
					<span className="text-gray-400">—</span>
				);

			const checkOutValue =
				item.checkOut !== "-" ? (
					<div className="inline-flex items-center gap-2">
						<Clock className="w-4 h-4 text-gray-400" />
						{item.checkOut}
					</div>
				) : (
					<span className="text-gray-400">â€”</span>
				);

			return (
				<>
					<div className="md:hidden">
						<div className="grid grid-cols-2 gap-x-8 gap-y-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
							<div>Check In</div>
							<div className="justify-self-end text-right">Check Out</div>
						</div>
						<div className="mt-1 grid grid-cols-2 items-center gap-x-8 gap-y-1">
							<div className="min-w-0">{checkInValue}</div>
							<div className="min-w-0 justify-self-end">{checkOutValue}</div>
						</div>
					</div>

					<div className="hidden md:block">{checkInValue}</div>
				</>
			);
		},
	},
	{
		key: "checkOut",
		header: "Check Out",
		hideOnMobile: true,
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
		hideHeaderOnMobile: true,
		render: (item) => (
			<>
				<div className="md:hidden">
					<div className="grid grid-cols-2 gap-x-8 gap-y-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
						<div>Duration</div>
						<div className="justify-self-end text-right">Location</div>
					</div>
					<div className="mt-1 grid grid-cols-2 items-center gap-x-8 gap-y-1">
						<div className="min-w-0">
							<span className="text-gray-700">{item.duration}</span>
						</div>
						<div className="min-w-0 justify-self-end">
							<div className="inline-flex items-center gap-2">
								<MapPin className="w-4 h-4 text-gray-400" />
								<span className="text-gray-700">{item.location}</span>
							</div>
						</div>
					</div>
				</div>

				<div className="hidden md:block">
					<span className="text-gray-700">{item.duration}</span>
				</div>
			</>
		),
	},
	{
		key: "location",
		header: "Location",
		hideOnMobile: true,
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
		hideOnMobile: true,
		render: (item) => (
			<span
				className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusConfig[item.status].color}`}
			>
				{statusConfig[item.status].label}
			</span>
		),
	},
];
