import type { ReactNode } from "react";
import Skeleton from "../../common/Skeleton";

function Card({
	children,
	className = "",
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={`bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 ${className}`}
		>
			{children}
		</div>
	);
}

function StatCardSkeleton() {
	return (
		<div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200">
			<div className="flex items-center justify-between mb-2 sm:mb-4">
				<Skeleton className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl" />
				<Skeleton className="h-5 w-14 rounded-full" />
			</div>
			<Skeleton className="h-3 w-24 sm:w-28" />
			<Skeleton className="h-7 sm:h-9 w-20 sm:w-24 mt-2" />
		</div>
	);
}

function StatsGridSkeleton({ count = 4 }: { count?: number }) {
	return (
		<div
			className="
        grid
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-2
        lg:grid-cols-4
        gap-3 sm:gap-4 md:gap-6
      "
		>
			{Array.from({ length: count }).map((_, index) => (
				<StatCardSkeleton key={index} />
			))}
		</div>
	);
}

function ListItemSkeleton() {
	return (
		<div className="flex items-center justify-between rounded-xl border border-gray-200 p-3 sm:p-4 gap-3">
			<div className="flex items-center gap-3 min-w-0">
				<Skeleton className="w-8 h-8 rounded-full shrink-0" />
				<div className="min-w-0 space-y-2">
					<Skeleton className="h-4 w-40 max-w-[60vw]" />
					<Skeleton className="h-3 w-24" />
				</div>
			</div>
			<Skeleton className="h-6 w-20 rounded-full shrink-0" />
		</div>
	);
}

function DataTableSkeleton({
	rows = 8,
	cols = 6,
	mobileCards = 6,
	mobileFields = 5,
}: {
	rows?: number;
	cols?: number;
	mobileCards?: number;
	mobileFields?: number;
}) {
	const cellWidths = ["w-24", "w-32", "w-40", "w-28", "w-36", "w-20"];

	return (
		<>
			{/* ---------- DESKTOP TABLE (matches components/common/Table.tsx) ---------- */}
			<div className="hidden md:block bg-white rounded-2xl border border-gray-100 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full min-w-[600px]">
						<thead className="bg-gray-50 border-b border-gray-100">
							<tr>
								{Array.from({ length: cols }).map((_, index) => (
									<th key={index} className="px-6 py-4 text-left">
										<Skeleton className="h-3 w-20 rounded-md" />
									</th>
								))}
							</tr>
						</thead>

						<tbody className="divide-y divide-gray-100">
							{Array.from({ length: rows }).map((_, rowIndex) => (
								<tr key={rowIndex}>
									{Array.from({ length: cols }).map((_, colIndex) => (
										<td key={colIndex} className="px-6 py-4">
											<Skeleton
												className={`h-4 ${cellWidths[colIndex % cellWidths.length]} rounded-md`}
											/>
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* ---------- MOBILE CARDS (matches components/common/Table.tsx) ---------- */}
			<div className="md:hidden space-y-4">
				{Array.from({ length: mobileCards }).map((_, index) => (
					<div
						key={index}
						className="rounded-2xl border border-slate-200/60 bg-linear-to-br from-white to-slate-50/60 p-4 shadow-sm ring-1 ring-black/5"
					>
						<div className="divide-y divide-slate-100/80">
							{Array.from({ length: mobileFields }).map((__, fieldIndex) => (
								<div key={fieldIndex} className="py-3 first:pt-0 last:pb-0">
									<Skeleton className="h-3 w-24 rounded-md" />
									<Skeleton className="mt-2 h-4 w-44 rounded-md" />
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</>
	);
}

function PaginationSkeleton() {
	return (
		<div className="pt-4 text-sm">
			<div className="flex items-center justify-between gap-3">
				<Skeleton className="h-8 w-24 rounded-lg" />
				<Skeleton className="h-8 w-24 rounded-lg" />
			</div>
		</div>
	);
}

export function HrDashboardDashboardSkeleton() {
	return (
		<div className="cu w-full  mx-auto space-y-6" aria-busy="true">
			<StatsGridSkeleton />

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				<div className="w-full lg:col-span-2 min-h-[300px]">
					<Card>
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
							<div className="space-y-2">
								<Skeleton className="h-5 w-40" />
								<Skeleton className="h-4 w-52" />
							</div>
							<div className="inline-flex w-fit self-start sm:self-auto gap-1 bg-gray-100 p-1 rounded-lg">
								<Skeleton className="h-8 w-20 rounded-md" />
								<Skeleton className="h-8 w-20 rounded-md" />
							</div>
						</div>
						<Skeleton className="h-52 sm:h-64 w-full rounded-xl" />
					</Card>
				</div>

				<div className="w-full lg:col-span-1 min-h-[300px]">
					<Card className="max-h-[400px] overflow-hidden">
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
							<div className="space-y-2">
								<Skeleton className="h-5 w-36" />
								<Skeleton className="h-4 w-20" />
							</div>
						</div>
						<div className="space-y-3">
							{Array.from({ length: 5 }).map((_, index) => (
								<ListItemSkeleton key={index} />
							))}
						</div>
					</Card>
				</div>
			</div>

			<div className="w-full overflow-x-auto">
				<Card>
					<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
						<div className="space-y-2">
							<Skeleton className="h-5 w-44" />
							<Skeleton className="h-4 w-32" />
						</div>
						<Skeleton className="h-4 w-16" />
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
						{Array.from({ length: 6 }).map((_, index) => (
							<div
								key={index}
								className="flex items-center justify-between rounded-xl border border-gray-200 p-3 sm:p-4 gap-3"
							>
								<div className="flex items-center gap-3 min-w-0">
									<Skeleton className="w-8 h-8 rounded-full shrink-0" />
									<div className="min-w-0 space-y-2">
										<Skeleton className="h-4 w-32" />
										<Skeleton className="h-3 w-24" />
									</div>
								</div>
								<Skeleton className="h-6 w-20 rounded-full shrink-0" />
							</div>
						))}
					</div>
				</Card>
			</div>
		</div>
	);
}

export function HrDashboardEmployeesSkeleton() {
	return (
		<div className="w-full  mx-auto space-y-6" aria-busy="true">
			{/* HEADER (matches pages/hr-dashboard/Employees.tsx) */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-40" />
					<Skeleton className="h-4 w-44" />
				</div>

				<div className="flex flex-col md:flex-row md:flex-nowrap gap-2 w-full md:w-auto">
					<Skeleton className="h-10 w-full md:w-40 rounded-lg" />
					<Skeleton className="h-10 w-full md:w-28 rounded-lg" />
				</div>
			</div>

			{/* FILTER BAR (matches pages/hr-dashboard/Employees.tsx) */}
			<div className="border border-gray-200 rounded-xl bg-white p-4 space-y-3">
				<div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
					<Skeleton className="h-11 sm:h-12 w-full sm:max-w-sm md:max-w-md rounded-xl" />

					<div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-nowrap sm:items-center">
						<Skeleton className="h-10 w-full sm:w-40 md:w-48 rounded-lg" />
						<Skeleton className="h-10 w-full sm:w-40 md:w-48 rounded-lg" />
					</div>
				</div>
			</div>

			{/* TABLE SHELL (matches pages/hr-dashboard/Employees.tsx) */}
			<div className="w-full rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
				<div className="overflow-auto">
					<DataTableSkeleton
						rows={10}
						cols={6}
						mobileCards={6}
						mobileFields={5}
					/>
				</div>
			</div>
			<PaginationSkeleton />
		</div>
	);
}

export function HrDashboardShiftsSkeleton() {
	return (
		<div className="w-full  mx-auto space-y-6" aria-busy="true">
			{/* HEADER (matches pages/hr-dashboard/Shifts.tsx) */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-44" />
					<Skeleton className="h-4 w-64" />
				</div>
				<Skeleton className="h-10 w-full sm:w-40 rounded-xl" />
			</div>

			{/* FILTER CARD (matches pages/hr-dashboard/Shifts.tsx) */}
			<div className="space-y-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
				<div className="flex gap-3 flex-wrap">
					<Skeleton className="h-10 flex-1 min-w-[200px] rounded-xl" />
					<Skeleton className="h-10 w-48 min-w-[150px] rounded-xl" />
					<Skeleton className="h-10 w-40 min-w-[130px] rounded-xl" />
					<Skeleton className="h-10 w-40 min-w-[130px] rounded-xl" />
				</div>
			</div>

			{/* STATS (matches pages/hr-dashboard/Shifts.tsx) */}
			<StatsGridSkeleton count={4} />

			{/* TABLE (matches pages/hr-dashboard/Shifts.tsx) */}
			<div className="w-full rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
				<div className="overflow-auto">
					<DataTableSkeleton
						rows={8}
						cols={8}
						mobileCards={8}
						mobileFields={6}
					/>
				</div>
			</div>
			<PaginationSkeleton />
		</div>
	);
}

export function HrDashboardAttendanceSkeleton() {
	return (
		<div className="w-full  mx-auto space-y-6" aria-busy="true">
			{/* HEADER (matches pages/hr-dashboard/Attendance.tsx) */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-44" />
					<Skeleton className="h-4 w-64" />
				</div>
				<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
					<Skeleton className="h-10 w-full sm:w-28 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-32 rounded-lg" />
				</div>
			</div>

			{/* FILTER CARD (matches pages/hr-dashboard/Attendance.tsx) */}
			<div className="space-y-4 bg-white border border-gray-200 rounded-xl p-4">
				<div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-3 md:items-center">
					<Skeleton className="h-11 sm:h-12 w-full lg:max-w-md rounded-xl" />
					<Skeleton className="h-10 w-full sm:w-48 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-48 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-48 lg:w-24 rounded-lg" />
				</div>

				<div className="flex flex-wrap gap-2">
					{Array.from({ length: 5 }).map((_, index) => (
						<Skeleton key={index} className="h-9 w-24 rounded-full" />
					))}
				</div>
			</div>

			{/* TABLE (matches pages/hr-dashboard/Attendance.tsx) */}
			<div className="rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
				<div className="overflow-auto">
					<DataTableSkeleton
						rows={10}
						cols={8}
						mobileCards={6}
						mobileFields={4}
					/>
				</div>
			</div>
			<PaginationSkeleton />
		</div>
	);
}

export function HrDashboardHistorySkeleton() {
	return (
		<div className="w-full mx-auto space-y-6" aria-busy="true">
			{/* HEADER (matches pages/hr-dashboard/History.tsx) */}
			<div className="flex flex-wrap items-center gap-4">
				<Skeleton className="h-6 w-6 rounded" />
				<div className="flex items-center gap-3 min-w-0">
					<Skeleton className="h-10 w-10 rounded-full shrink-0" />
					<div className="min-w-0 space-y-2">
						<Skeleton className="h-7 w-56 max-w-[70vw] rounded" />
						<Skeleton className="h-3 w-72 max-w-[80vw] rounded" />
					</div>
				</div>
			</div>

			{/* TABS */}
			<div className="border-b border-gray-200 flex gap-6 pb-3">
				<Skeleton className="h-5 w-20 rounded" />
				<Skeleton className="h-5 w-16 rounded" />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
				{/* CALENDAR CARD */}
				<div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
					<div className="flex items-center justify-center gap-6 mb-5">
						<Skeleton className="h-7 w-7 rounded-full" />
						<Skeleton className="h-5 w-28 rounded" />
						<Skeleton className="h-7 w-7 rounded-full" />
					</div>

					<div className="grid grid-cols-7 mb-2 gap-1">
						{Array.from({ length: 7 }).map((_, index) => (
							<Skeleton key={index} className="h-4 w-full rounded" />
						))}
					</div>

					<div className="grid grid-cols-7 gap-1">
						{Array.from({ length: 35 }).map((_, index) => (
							<Skeleton key={index} className="aspect-square rounded-xl" />
						))}
					</div>

					<div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-4">
						{Array.from({ length: 4 }).map((_, index) => (
							<div key={index} className="flex items-center gap-2">
								<Skeleton className="h-2 w-2 rounded-full" />
								<Skeleton className="h-3 w-16 rounded" />
							</div>
						))}
					</div>
				</div>

				{/* DETAILS CARD */}
				<div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
					<Skeleton className="h-5 w-40 rounded mb-5" />
					<div className="space-y-4">
						{Array.from({ length: 4 }).map((_, index) => (
							<div key={index} className="flex items-start gap-3">
								<Skeleton className="h-4 w-4 rounded" />
								<div className="space-y-2">
									<Skeleton className="h-3 w-20 rounded" />
									<Skeleton className="h-4 w-28 rounded" />
								</div>
							</div>
						))}
					</div>
					<div className="mt-5">
						<Skeleton className="h-6 w-24 rounded-full" />
					</div>
				</div>
			</div>

			{/* RECORDS TABLE */}
			<div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
				<div className="px-5 py-3.5 border-b border-gray-100 flex gap-4">
					{Array.from({ length: 6 }).map((_, index) => (
						<Skeleton key={index} className="h-3 w-20 rounded" />
					))}
				</div>
				<div className="divide-y divide-gray-100">
					{Array.from({ length: 6 }).map((_, rowIndex) => (
						<div key={rowIndex} className="px-5 py-3.5 flex gap-4">
							<Skeleton className="h-4 w-24 rounded" />
							<Skeleton className="h-4 w-20 rounded" />
							<Skeleton className="h-4 w-20 rounded" />
							<Skeleton className="h-4 w-20 rounded" />
							<Skeleton className="h-4 w-28 rounded" />
							<Skeleton className="h-5 w-16 rounded-full" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export function HrDashboardRequestsSkeleton() {
	return (
		<div className="w-full  mx-auto space-y-6" aria-busy="true">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-44" />
					<Skeleton className="h-4 w-40" />
				</div>

				<div className="pb-1">
					<div className="flex flex-wrap items-center gap-2">
						{Array.from({ length: 3 }).map((_, index) => (
							<Skeleton
								key={index}
								className="h-10 w-full sm:w-28 rounded-full"
							/>
						))}
					</div>
				</div>
			</div>

			<div className="space-y-4">
				{Array.from({ length: 5 }).map((_, index) => (
					<div
						key={index}
						className="rounded-2xl p-4 sm:p-5 border bg-white border-gray-200"
					>
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
							<div className="min-w-0 space-y-2">
								<Skeleton className="h-5 w-72 max-w-full" />
								<Skeleton className="h-4 w-44" />
								<Skeleton className="h-4 w-full" />
							</div>
							<Skeleton className="h-7 w-24 rounded-full self-start sm:self-center" />
						</div>
					</div>
				))}
			</div>

			{/* PAGINATION (matches pages/hr-dashboard/Requests.tsx) */}
			<div className="pt-4 text-sm">
				<div className="flex items-center justify-between gap-3">
					<Skeleton className="h-8 w-24 rounded-lg" />
					<Skeleton className="h-8 w-24 rounded-lg" />
				</div>
			</div>
		</div>
	);
}

export function HrDashboardReportsSkeleton() {
	return (
		<div className="w-full  mx-auto space-y-6" aria-busy="true">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-48" />
					<Skeleton className="h-4 w-56" />
				</div>

				<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto sm:justify-end">
					<Skeleton className="h-10 w-full sm:w-48 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-48 rounded-lg" />
				</div>
			</div>

			<StatsGridSkeleton />

			<div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
				<div className="xl:col-span-2 w-full">
					<Card>
						<div className="space-y-2 mb-4">
							<Skeleton className="h-5 w-40" />
							<Skeleton className="h-4 w-56" />
						</div>
						<Skeleton className="h-[250px] md:h-[370px] w-full rounded-xl" />
					</Card>
				</div>
				<div className="w-full">
					<Card>
						<div className="space-y-2 mb-4">
							<Skeleton className="h-5 w-52" />
							<Skeleton className="h-4 w-44" />
						</div>
						<Skeleton className="h-[220px] sm:h-[300px] w-full rounded-xl" />
					</Card>
				</div>
			</div>

			{/* Key Insights (matches components/hr-dashboard/reports/KeyInsights.tsx) */}
			<div className="bg-linear-to-r from-teal-50 to-cyan-50 p-4 sm:p-8 rounded-2xl border border-teal-100">
				<Skeleton className="h-6 w-32 mb-4 sm:mb-6" />

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
					{Array.from({ length: 6 }).map((_, index) => (
						<div
							key={index}
							className="bg-white p-4 sm:p-6 rounded-xl border border-gray-100 shadow-sm"
						>
							<Skeleton className="h-4 w-32" />
							<Skeleton className="h-7 w-20 mt-2" />
							<Skeleton className="h-4 w-40 mt-2" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export function HrDashboardSettingsSkeleton() {
	return (
		<div
			className="flex flex-col lg:flex-row gap-4 lg:gap-8 min-h-0 lg:h-full"
			aria-busy="true"
		>
			<aside className="lg:w-64 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-gray-200 pb-4 lg:pb-0 lg:pr-4 min-h-0">
				<Skeleton className="h-6 w-28 mb-2" />
				<Skeleton className="h-4 w-48 mb-4 lg:mb-6" />
				<nav className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[40vh] overflow-hidden pb-1 lg:pb-0 lg:max-h-none lg:flex lg:flex-col lg:gap-1 lg:overflow-y-auto lg:pr-1">
					{Array.from({ length: 7 }).map((_, index) => (
						<Skeleton
							key={index}
							className="h-10 w-full rounded-full lg:rounded-lg"
						/>
					))}
				</nav>
			</aside>

			<main className="flex-1 min-h-0">
				<div className="lg:h-full lg:overflow-y-auto">
					<div className="p-4 sm:p-6 lg:p-8 rounded-2xl space-y-6">
						<div className="space-y-2">
							<Skeleton className="h-7 w-28" />
							<Skeleton className="h-4 w-72" />
						</div>

						<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
							<div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-6">
								<div className="flex items-center gap-4">
									<Skeleton className="h-16 w-16 rounded-2xl" />
									<div className="flex-1 space-y-2">
										<Skeleton className="h-5 w-40" />
										<Skeleton className="h-4 w-20" />
										<Skeleton className="h-9 w-28 rounded-xl" />
									</div>
								</div>

								<div className="border-t border-gray-100" />

								<div className="space-y-3">
									<Skeleton className="h-4 w-44" />
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
										<Skeleton className="h-14 w-full rounded-xl" />
										<Skeleton className="h-14 w-full rounded-xl" />
										<Skeleton className="h-14 w-full rounded-xl" />
										<Skeleton className="h-14 w-full rounded-xl" />
									</div>
								</div>
							</div>

							<div className="space-y-4 lg:space-y-6">
								<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
									<Skeleton className="h-4 w-24" />
									<div className="space-y-3">
										<Skeleton className="h-12 w-full rounded-xl" />
										<Skeleton className="h-12 w-full rounded-xl" />
										<Skeleton className="h-12 w-full rounded-xl" />
										<Skeleton className="h-12 w-full rounded-xl" />
									</div>
								</div>

								<div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
									<Skeleton className="h-4 w-24" />
									<Skeleton className="h-12 w-full rounded-xl" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
