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

function TableSkeleton({
	rows = 8,
	cols = 6,
	headerCellClassName = "h-3",
	cellClassName = "h-4",
}: {
	rows?: number;
	cols?: number;
	headerCellClassName?: string;
	cellClassName?: string;
}) {
	return (
		<div className="w-full rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
			<div className="p-4 border-b border-gray-200">
				<div className="flex items-center justify-between gap-4">
					<Skeleton className="h-4 w-40" />
					<Skeleton className="h-9 w-28 rounded-lg" />
				</div>
			</div>

			<div className="p-4 space-y-3">
				<div
					className="grid gap-3"
					style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
				>
					{Array.from({ length: cols }).map((_, index) => (
						<Skeleton key={index} className={`${headerCellClassName} w-full`} />
					))}
				</div>

				{Array.from({ length: rows }).map((_, rowIndex) => (
					<div
						key={rowIndex}
						className="grid gap-3 items-center"
						style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
					>
						{Array.from({ length: cols }).map((_, colIndex) => (
							<Skeleton key={colIndex} className={`${cellClassName} w-full`} />
						))}
					</div>
				))}
			</div>
		</div>
	);
}

export function HrDashboardDashboardSkeleton() {
	return (
		<div
			className="w-full max-w-[1600px] mx-auto space-y-6 animate-[fadeSlideDown_.25s_ease-out]"
			aria-busy="true"
		>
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
					<Card className="max-h-[400px] overflow-y-auto">
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
							<div className="space-y-2">
								<Skeleton className="h-5 w-36" />
								<Skeleton className="h-4 w-20" />
							</div>
						</div>
						<div className="space-y-3">
							{Array.from({ length: 6 }).map((_, index) => (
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
		<div
			className="w-full max-w-[1600px] mx-auto space-y-6 animate-[fadeSlideDown_.25s_ease-out]"
			aria-busy="true"
		>
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-40" />
					<Skeleton className="h-4 w-32" />
				</div>
				<div className="flex gap-2 flex-wrap w-full sm:w-auto">
					<Skeleton className="h-10 w-40 rounded-lg" />
					<Skeleton className="h-10 w-28 rounded-lg" />
				</div>
			</div>

			<Card className="space-y-3">
				<div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
					<Skeleton className="h-10 w-full sm:max-w-md rounded-lg" />
					<div className="flex gap-2 flex-wrap">
						<Skeleton className="h-9 w-36 rounded-lg" />
						<Skeleton className="h-9 w-40 rounded-lg" />
						<Skeleton className="h-9 w-24 rounded-lg" />
					</div>
				</div>
				<Skeleton className="h-4 w-64" />
			</Card>

			<TableSkeleton
				rows={10}
				cols={6}
				headerCellClassName="h-4 sm:h-5"
				cellClassName="h-9 sm:h-10"
			/>
		</div>
	);
}

export function HrDashboardAttendanceSkeleton() {
	return (
		<div
			className="w-full max-w-[1600px] mx-auto space-y-6 animate-[fadeSlideDown_.25s_ease-out]"
			aria-busy="true"
		>
			{/* Alert banner placeholder */}
			<Skeleton className="h-12 w-full rounded-xl" />

			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-44" />
					<Skeleton className="h-4 w-56" />
				</div>
				<div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
					<Skeleton className="h-10 w-full sm:w-28 rounded-lg" />
					<Skeleton className="h-10 w-full sm:w-32 rounded-lg" />
				</div>
			</div>

			<Card className="space-y-4">
				<div className="flex flex-col lg:flex-row gap-3 lg:items-center">
					<Skeleton className="h-10 w-full lg:max-w-md rounded-lg" />
					<Skeleton className="h-9 w-full lg:w-48 rounded-lg" />
					<Skeleton className="h-9 w-full lg:w-48 rounded-lg" />
					<Skeleton className="h-10 w-full lg:w-28 rounded-lg" />
				</div>
				<div className="flex flex-wrap gap-2">
					{Array.from({ length: 5 }).map((_, index) => (
						<Skeleton key={index} className="h-9 w-24 rounded-full" />
					))}
				</div>
			</Card>

			<TableSkeleton
				rows={10}
				cols={7}
				headerCellClassName="h-4 sm:h-5"
				cellClassName="h-9 sm:h-10"
			/>
		</div>
	);
}

export function HrDashboardRequestsSkeleton() {
	return (
		<div
			className="space-y-6 max-w-7xl mx-auto animate-[fadeSlideDown_.25s_ease-out]"
			aria-busy="true"
		>
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-44" />
					<Skeleton className="h-4 w-40" />
				</div>
				<div className="flex flex-wrap gap-2">
					{Array.from({ length: 4 }).map((_, index) => (
						<Skeleton key={index} className="h-10 w-28 rounded-full" />
					))}
				</div>
			</div>

			<div className="space-y-4">
				{Array.from({ length: 6 }).map((_, index) => (
					<Card key={index}>
						<div className="flex items-start justify-between gap-4">
							<div className="space-y-2">
								<Skeleton className="h-5 w-64" />
								<Skeleton className="h-4 w-44" />
							</div>
							<Skeleton className="h-7 w-24 rounded-full" />
						</div>
						<div className="mt-4 space-y-2">
							<Skeleton className="h-4 w-full" />
							<Skeleton className="h-4 w-5/6" />
						</div>
					</Card>
				))}
			</div>
		</div>
	);
}

export function HrDashboardReportsSkeleton() {
	return (
		<div
			className="w-full max-w-[1600px] mx-auto space-y-6 animate-[fadeSlideDown_.25s_ease-out]"
			aria-busy="true"
		>
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div className="space-y-2">
					<Skeleton className="h-6 w-48" />
					<Skeleton className="h-4 w-56" />
				</div>
				<div className="flex flex-wrap gap-2 sm:justify-end">
					<Skeleton className="h-10 w-28 rounded-lg" />
					<Skeleton className="h-10 w-44 rounded-lg" />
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
						<Skeleton className="h-64 w-full rounded-xl" />
					</Card>
				</div>
				<div className="w-full">
					<Card>
						<div className="space-y-2 mb-4">
							<Skeleton className="h-5 w-52" />
							<Skeleton className="h-4 w-44" />
						</div>
						<Skeleton className="h-64 w-full rounded-xl" />
					</Card>
				</div>
			</div>

			<Card>
				<div className="space-y-2">
					<Skeleton className="h-5 w-32" />
					<Skeleton className="h-4 w-72" />
				</div>
				<div className="mt-4 space-y-3">
					{Array.from({ length: 4 }).map((_, index) => (
						<div key={index} className="flex items-start gap-3">
							<Skeleton className="h-6 w-6 rounded-md" />
							<div className="flex-1 space-y-2">
								<Skeleton className="h-4 w-48" />
								<Skeleton className="h-4 w-full" />
							</div>
						</div>
					))}
				</div>
			</Card>
		</div>
	);
}

export function HrDashboardSettingsSkeleton() {
	return (
		<div
			className="flex gap-8 animate-[fadeSlideDown_.25s_ease-out]"
			aria-busy="true"
		>
			<aside className="w-64 border-r border-gray-200 pr-4">
				<Skeleton className="h-6 w-28 mb-2" />
				<Skeleton className="h-4 w-48 mb-6" />
				<nav className="space-y-1">
					{Array.from({ length: 6 }).map((_, index) => (
						<div
							key={index}
							className="w-full flex items-center gap-3 px-4 py-3 rounded-lg"
						>
							<Skeleton className="w-5 h-5 rounded-md" />
							<Skeleton className="h-4 w-28" />
						</div>
					))}
				</nav>
			</aside>

			<main className="flex-1">
				<div className="p-8 rounded-2xl">
					<div className="mb-8 space-y-2">
						<Skeleton className="h-7 w-56" />
						<Skeleton className="h-4 w-72" />
					</div>

					<div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-2xl">
						<div className="flex items-start gap-3 mb-6">
							<Skeleton className="w-5 h-5 rounded-md mt-0.5" />
							<div className="space-y-2">
								<Skeleton className="h-5 w-32" />
								<Skeleton className="h-4 w-64" />
							</div>
						</div>

						<div className="space-y-4">
							<div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200">
								<div className="space-y-2">
									<Skeleton className="h-4 w-40" />
									<Skeleton className="h-4 w-72" />
								</div>
								<Skeleton className="h-9 w-28 rounded-lg" />
							</div>

							<div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200">
								<div className="space-y-2">
									<Skeleton className="h-4 w-40" />
									<Skeleton className="h-4 w-72" />
								</div>
								<Skeleton className="h-9 w-28 rounded-lg" />
							</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
}
