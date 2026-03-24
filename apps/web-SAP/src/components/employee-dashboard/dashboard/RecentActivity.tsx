import { useState } from "react";
import { Calendar, ChevronDown, ChevronUp } from "lucide-react";
import type { AttendanceLog } from "../types/attendanceStatus";

interface Props {
	logs: Array<AttendanceLog>;
}
// set initail attendance log
const INITIAL_VISIBLE = 4;

// function to show  all Attendance log
export default function RecentActivity({ logs }: Props) {
	const [showAll, setShowAll] = useState(false);

	const visibleLogs = showAll ? logs : logs.slice(0, INITIAL_VISIBLE);
	const hasMore = logs.length > INITIAL_VISIBLE;

	return (
		<div className="rounded-2xl border border-slate-200/60 bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
			<div className="flex items-start sm:items-center justify-between mb-4 gap-2">
				<div>
					<h3 className="text-base font-semibold text-slate-900 sm:text-lg">
						Recent Activity
					</h3>
					<p className="mt-1 text-sm text-slate-600 sm:mt-2">
						Your attendance log
					</p>
				</div>

				{hasMore && (
					<button
						type="button"
						onClick={() => setShowAll((prev) => !prev)}
						aria-expanded={showAll}
						className="cursor-pointer shrink-0 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
					>
						{showAll ? (
							<>
								Show less <ChevronUp className="w-4 h-4" />
							</>
						) : (
							<>
								View all <ChevronDown className="w-4 h-4" />
							</>
						)}
					</button>
				)}
			</div>

			<div className="space-y-3">
				{visibleLogs.map((log) => {
					const status =
						log.status === "Late"
							? {
									border: "border-orange-200",
									bg: "bg-orange-50",
									text: "text-orange-700",
								}
							: {
									border: "border-primary/20",
									bg: "bg-primary-light",
									text: "text-primary",
								};

					return (
						<div
							key={log.id}
							className="animate-[fadeSlideDown_.25s_ease-out] rounded-2xl border border-slate-200/60 bg-linear-to-br from-white to-slate-50/60 p-3 sm:p-4 shadow-sm ring-1 ring-black/5"
						>
							<div className="flex justify-between items-center  gap-3">
								<div className="flex gap-3 ">
									<div className="mt-0.5 inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
										<Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
									</div>

									<div className="min-w-0">
										<p className="truncate text-xs sm:text-sm font-semibold text-slate-900">
											{log.date}
										</p>

										<p className="mt-0.5 text-xs sm:text-sm text-slate-600 wrap-break-word">
											{log.timeRange}
										</p>
									</div>
								</div>
								<div className="mt-3 flex flex-col gap-2 items-center sm:flex-row sm:items-center sm:justify-end">
									<p className="text-xs sm:text-sm  text-slate-700 text-left sm:text-right">
										{log.duration}
									</p>

									<span
										className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] sm:text-xs font-semibold ${status.border} ${status.bg} ${status.text}`}
									>
										<span
											className={`h-1.5 w-1.5 rounded-full ${
												log.status === "Late" ? "bg-orange-500" : "bg-primary"
											}`}
										/>
										{log.status}
									</span>
								</div>
							</div>
						</div>
					);
				})}
			</div>

			{showAll && hasMore && (
				<button
					type="button"
					onClick={() => setShowAll(false)}
					className="mt-4 inline-flex w-full items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:border-primary/40 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary"
				>
					Show less <ChevronUp className="w-4 h-4" />
				</button>
			)}
		</div>
	);
}
