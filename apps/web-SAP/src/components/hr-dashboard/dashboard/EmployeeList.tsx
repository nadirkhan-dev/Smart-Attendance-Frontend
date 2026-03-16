import type { Employee } from "../types/dashboard";

interface Props {
	employees: Employee[];
	title: string;
	subtitle: string;
	className?: string; // <-- added optional className for scroll
}

export default function EmployeeList({
	employees,
	title,
	subtitle,
	className,
}: Props) {
	const isRecentCheckIns = title === "Recent Check-ins";

	return (
		<div
			className={`bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 ${className}`}
		>
			{/* HEADER */}
			<div className="mb-4">
				<div className="flex items-center justify-between gap-3">
					<h3 className="min-w-0 text-base sm:text-lg font-semibold leading-6 sm:leading-7 text-gray-900">
						{title}
					</h3>

					{isRecentCheckIns && (
						<a
							href="#"
							className="shrink-0 whitespace-nowrap text-xs sm:text-sm font-medium leading-6 sm:leading-7 text-primary hover:text-primary/80"
						>
							View All
						</a>
					)}
				</div>

				<p className="text-xs sm:text-sm text-gray-500">{subtitle}</p>
			</div>

			{/* LIST */}
			<div
				className={
					isRecentCheckIns
						? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
						: "space-y-3"
				}
			>
				{employees.map((emp) => (
					<div
						key={emp.id}
						className={`
              flex items-center justify-between
              rounded-xl border border-gray-200
              p-3 sm:p-4 gap-3
            `}
					>
						{/* LEFT */}
						<div className="flex items-center gap-3 min-w-0">
							<div className="w-8 h-8 shrink-0 bg-gray-200 rounded-full flex items-center justify-center">
								<span className="text-xs font-medium text-gray-600">
									{emp.name
										.split(" ")
										.map((n) => n[0])
										.join("")}
								</span>
							</div>

							<div className="min-w-0">
								<p className="text-sm font-medium text-gray-900 truncate">
									{emp.name}
								</p>
								<p className="text-xs text-gray-500 truncate">
									{emp.department}
								</p>
							</div>
						</div>

						{/* RIGHT */}
						<span
							className={`shrink-0 text-xs sm:text-sm font-medium px-3 py-1 rounded-full ${
								title.includes("Late")
									? "text-orange-600 bg-orange-100"
									: "text-primary bg-primary-light"
							}`}
						>
							{emp.time}
						</span>
					</div>
				))}
			</div>
		</div>
	);
}
