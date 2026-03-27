import type { HrRequest } from "../../../store/hr-dashboard/requests/hr-requests.type";

export default function HrRequestCard({
	request,
	onClick,
}: {
	request: HrRequest;
	onClick: () => void;
}) {
	const statusColor: Record<HrRequest["status"], string> = {
		PENDING: "bg-yellow-100 text-yellow-700",
		APPROVED: "bg-green-100 text-green-700",
		REJECTED: "bg-red-100 text-red-700",
	};

	const isDisabled =
		request.status !== "PENDING" || request.actionable === false;

	return (
		<div
			onClick={!isDisabled ? onClick : undefined}
			className={`rounded-2xl p-4 sm:p-5 border transition
        ${
					isDisabled
						? "bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed"
						: "bg-white border-gray-200 cursor-pointer hover:shadow"
				}
      `}
		>
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="min-w-0">
					<div className="flex items-center gap-2 min-w-0">
						<p className="font-medium truncate">{request.user.name}</p>
						<span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-slate-700">
							{request.type}
						</span>
					</div>

					<p className="text-sm text-gray-600">
						{request.startDate} → {request.endDate}
					</p>

					<p className="text-sm text-gray-500 mt-1 line-clamp-2">
						{request.reason}
					</p>
				</div>

				<span
					className={`self-start sm:self-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${statusColor[request.status]}`}
				>
					{request.status}
				</span>
			</div>
		</div>
	);
}
