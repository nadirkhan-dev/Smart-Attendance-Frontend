import type { ReactNode } from "react";

interface Props {
	icon: ReactNode;
	label: string;
	value: string | number;
	progress?: number;
	color?: string;
	singleLineLabel?: boolean;
}

export default function StatCard({
	icon,
	label,
	value,
	progress,
	color = "bg-primary",
	singleLineLabel = false,
}: Props) {
	return (
		<div className="rounded-xl p-3 w-full bg-gray-50">
			<div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
				<div className="flex items-start gap-2 min-w-0">
					<div className="w-5 h-5 shrink-0 mt-0.5">{icon}</div>
					<span
						className={`text-sm text-gray-500 leading-snug min-w-0 ${
							singleLineLabel
								? "whitespace-nowrap overflow-hidden text-ellipsis"
								: "wrap-break-word"
						}`}
					>
						{label}
					</span>
				</div>

				<p className="text-base font-medium text-gray-900 sm:whitespace-nowrap shrink-0 tabular-nums">
					{value}
				</p>
			</div>
			{progress !== undefined && (
				<div className="mt-2 w-full bg-gray-100 rounded-full h-1.5">
					<div
						className={`h-1.5 rounded-full ${color}`}
						style={{ width: `${progress}%` }}
					/>
				</div>
			)}
		</div>
	);
}
