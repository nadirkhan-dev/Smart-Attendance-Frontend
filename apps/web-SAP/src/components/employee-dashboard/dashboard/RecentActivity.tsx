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
		<div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
			<div className="flex items-start sm:items-center justify-between mb-4 gap-2">
				<div>
					<h3 className="font-medium text-lg">Recent Activity</h3>
					<p className="text-sm text-gray-600 mt-1 sm:mt-2">
						Your attendance log
					</p>
				</div>

				{hasMore && (
					<button
						onClick={() => setShowAll((prev) => !prev)}
						className="text-sm text-primary hover:scale-105 flex items-center gap-1 shrink-0 cursor-pointer"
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

			<div className="space-y-3 ">
				{visibleLogs.map((log) => {
					const status =
						log.status === "Late"
							? {
									border: "border-orange-400",
									bg: "bg-orange-50",
									text: "text-orange-700",
								}
							: {
									border: "border-dark",
									bg: "bg-primary-light",
									text: "text-primary",
								};

					return (
						<div
							key={log.id}
							className="animate-[fadeSlideDown_.25s_ease-out] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
						>
							{/* LEFT */}
							<div className="flex items-center gap-3">
								<Calendar className="w-5 h-5 text-gray-400 shrink-0" />
								<div>
									<p className="font-medium">{log.date}</p>
									<p className="text-sm text-gray-600">{log.timeRange}</p>
								</div>
							</div>

							{/* RIGHT */}
							<div className="flex items-center gap-3 sm:justify-end">
								<p className="font-medium text-gray-700 text-sm sm:text-base">
									{log.duration}
								</p>
								<span
									className={`px-3 py-1 text-xs font-medium rounded-lg border whitespace-nowrap ${status.border} ${status.bg} ${status.text}`}
								>
									{log.status}
								</span>
							</div>
						</div>
					);
				})}
			</div>

			{/* Bottom toggle for easy access when expanded */}
			{showAll && hasMore && (
				<button
					onClick={() => setShowAll(false)}
					className="mt-4 w-full text-sm text-gray-500 hover:text-primary flex items-center justify-center gap-1 py-2 border border-gray-200 rounded-lg hover:border-primary transition-colors"
				>
					Show less <ChevronUp className="w-4 h-4" />
				</button>
			)}
		</div>
	);
}
