import { useEffect, useMemo, useState } from "react";
import { Download, Calendar, Clock, FileText, Eye, MapPin } from "lucide-react";
import { format } from "date-fns";

import StatsCard from "../../components/employee-dashboard/history/StatsCard";
import FilterChips from "../../components/common/FilterChips";
import Button from "../../components/common/Button";
import { Column } from "../../components/common/Table";
import PaginatedTable from "../../components/common/PaginatedTable";
import { useHistory } from "../../store/employee-dashboard/history/history.store";
import type { HistoryItem } from "../../store/employee-dashboard/history/history.type";
import { Dropdown } from "../../components/common/Dropdown";
import Skeleton from "../../components/common/Skeleton";

function HistorySkeleton() {
	return (
		<div className="space-y-6 " aria-busy="true">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="space-y-2">
					<Skeleton className="h-6 w-56" />
					<Skeleton className="h-4 w-44" />
				</div>
				<Skeleton className="h-10 w-full sm:w-32 rounded-lg" />
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{Array.from({ length: 3 }).map((_, index) => (
					<div
						key={index}
						className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100"
					>
						<div className="flex items-center justify-between">
							<Skeleton className="h-10 w-10 rounded-xl" />
							<Skeleton className="h-4 w-16" />
						</div>
						<Skeleton className="mt-4 h-4 w-32" />
						<Skeleton className="mt-3 h-7 w-20" />
					</div>
				))}
			</div>

			<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
				<div className="flex flex-col sm:flex-row gap-3 sm:items-center">
					<Skeleton className="h-10 w-full sm:w-44 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-80 rounded-lg" />
				</div>

				<div className="mt-4 hidden md:block">
					<div className="overflow-x-auto">
						<table className="w-full min-w-[900px]">
							<thead className="bg-gray-50 border-b border-gray-100">
								<tr>
									{Array.from({ length: 7 }).map((_, index) => (
										<th key={index} className="px-6 py-4 text-left">
											<Skeleton className="h-3 w-20 rounded-md" />
										</th>
									))}
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-100">
								{Array.from({ length: 8 }).map((_, rowIndex) => (
									<tr key={rowIndex}>
										{Array.from({ length: 7 }).map((__, colIndex) => (
											<td key={colIndex} className="px-6 py-4">
												<Skeleton className="h-4 w-32 rounded-md" />
											</td>
										))}
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				<div className="mt-4 md:hidden space-y-4">
					{Array.from({ length: 6 }).map((_, index) => (
						<div
							key={index}
							className="rounded-2xl border border-slate-200/60 bg-linear-to-br from-white to-slate-50/60 p-4 shadow-sm ring-1 ring-black/5"
						>
							<div className="space-y-3">
								<Skeleton className="h-3 w-24 rounded-md" />
								<Skeleton className="h-4 w-44 rounded-md" />
								<Skeleton className="h-3 w-24 rounded-md" />
								<Skeleton className="h-4 w-36 rounded-md" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

const columns: Column<HistoryItem>[] = [
	{
		key: "date",
		header: "Date",
		render: (item) => (
			<div className="flex items-center gap-2">
				<Calendar className="w-4 h-4 text-gray-400" />
				{format(new Date(item.date), "MMM d, yyyy")}
			</div>
		),
	},
	{
		key: "checkIn",
		header: "Check In",
		hideOnMobile: true,
		render: (item) =>
			item.checkIn ? (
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
		hideOnMobile: true,
		render: (item) =>
			item.checkOut ? (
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
		hideOnMobile: true,
		render: (item) =>
			item.duration ? (
				<div className="flex items-center gap-2">
					<Clock className="w-4 h-4 text-gray-400" />
					{item.duration}
				</div>
			) : (
				<span className="text-gray-400">—</span>
			),
	},
	{
		key: "location",
		header: "Location",
		hideOnMobile: true,
		render: (item) =>
			item.location ? (
				<div className="flex items-center gap-2">
					<MapPin className="w-4 h-4 text-gray-400" />
					{item.location}
				</div>
			) : (
				<span className="text-gray-400">—</span>
			),
	},
	{
		key: "status",
		header: "Status",
		render: (item) => {
			const map = {
				"on-time": "bg-teal-100 text-teal-700",
				late: "bg-orange-100 text-orange-700",
				wfh: "bg-blue-100 text-blue-700",
				absent: "bg-gray-100 text-gray-700",
			};

			return (
				<span
					className={`px-3 py-1 rounded-full text-xs font-medium ${map[item.status]}`}
				>
					{item.status.replace("-", " ").toUpperCase()}
				</span>
			);
		},
	},
	{
		key: "actions",
		header: "Report",
		hideOnMobile: true,
		render: (item) =>
			item.hasReport ? (
				<button className="flex items-center gap-2 text-gray-500 hover:text-green-700">
					<Eye className="w-4 h-4" />
					View
				</button>
			) : (
				<span className="text-gray-400">—</span>
			),
	},
];

export default function History() {
	const { data: history = [], isLoading: loading } = useHistory();

	const [filteredData, setFilteredData] = useState<HistoryItem[]>([]);
	const [filter, setFilter] = useState("all");
	const [selectedMonth, setSelectedMonth] = useState("All");

	const MONTHS = [
		"All",
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];

	useEffect(() => {
		setFilteredData(history);
	}, [history]);

	const finalData = useMemo(() => {
		return filteredData.filter((d) => {
			const statusMatch = filter === "all" || d.status === filter;

			const monthMatch =
				selectedMonth === "All" ||
				new Date(d.date).getMonth() === MONTHS.indexOf(selectedMonth) - 1;

			return statusMatch && monthMatch;
		});
	}, [filteredData, filter, selectedMonth]);

	const stats = {
		totalRecords: history.length,
		attendanceRate: history.length
			? Math.round(
					(history.filter((h) => h.status !== "on-time").length /
						history.length) *
						100
				)
			: 0,
		totalHours: history.filter((h) => h.duration).length * 8,
		reportsSubmitted: history.filter((h) => h.hasReport).length,
	};

	if (loading) {
		return <HistorySkeleton />;
	}

	return (
		<div className="space-y-6 ">
			{/* Header */}
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h2 className="text-xl font-semibold text-gray-900">
						Attendance History
					</h2>
					<p className="text-sm text-gray-600">
						{stats.totalRecords} records total
					</p>
				</div>

				<Button variant="dark" className="w-full sm:w-auto">
					<Download className="w-4 h-4" />
					Export
				</Button>
			</div>

			{/* Stats */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<StatsCard
					icon={<Calendar className="w-6 h-6 text-white" />}
					label="Attendance Rate"
					value={`${stats.attendanceRate}%`}
					color="bg-primary"
				/>
				<StatsCard
					icon={<Clock className="w-6 h-6 text-white" />}
					label="Total Hours"
					value={`${stats.totalHours}h`}
					color="bg-blue-400"
				/>
				<StatsCard
					icon={<FileText className="w-6 h-6 text-white" />}
					label="Reports Submitted"
					value={stats.reportsSubmitted}
					color="bg-orange-400"
				/>
			</div>

			{/* Filters */}
			<div className="flex flex-col sm:flex-row gap-3 sm:items-center">
				<Dropdown
					months={MONTHS}
					selectedMonth={selectedMonth}
					setSelectedMonth={setSelectedMonth}
				/>

				<FilterChips
					chips={[
						{
							label: "All",
							value: "all",
							active: filter === "all",
							onClick: () => setFilter("all"),
						},
						{
							label: "Present",
							value: "on-time",
							active: filter === "on-time",
							onClick: () => setFilter("on-time"),
						},
						{
							label: "Late",
							value: "late",
							active: filter === "late",
							onClick: () => setFilter("late"),
						},
						{
							label: "WFH",
							value: "wfh",
							active: filter === "wfh",
							onClick: () => setFilter("wfh"),
						},
						{
							label: "Absent",
							value: "absent",
							active: filter === "absent",
							onClick: () => setFilter("absent"),
						},
					]}
				/>
			</div>

			{/* Table */}
			<PaginatedTable
				columns={columns}
				data={finalData}
				rowKey="id"
				perPage={10}
			/>
		</div>
	);
}
