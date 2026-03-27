import type { ReactNode } from "react";

export interface Column<T> {
	key: keyof T | "actions";
	header: string;
	render?: (item: T) => ReactNode;
	width?: string;
	align?: "left" | "center" | "right";
	hideOnMobile?: boolean;
	hideHeaderOnMobile?: boolean;
	accessor?: keyof T;
}

export interface TableData {
	id: string | number;
}

interface DataTableProps<T extends TableData> {
	columns: Column<T>[];
	data: T[];
	rowKey: keyof T | ((item: T) => string | number);
	emptyMessage?: string;
	onRowClick?: (item: T) => void;
}

export default function DataTable<T extends TableData>({
	columns,
	data,
	rowKey,
	emptyMessage = "No records found",
	onRowClick,
}: DataTableProps<T>) {
	if (data.length === 0) {
		return (
			<div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
				<p className="text-gray-500">{emptyMessage}</p>
			</div>
		);
	}

	return (
		<>
			{/* ---------- DESKTOP TABLE ---------- */}
			<div className="hidden md:block bg-white rounded-2xl border border-gray-100 overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full min-w-[600px]">
						<thead className="bg-gray-50 border-b border-gray-100">
							<tr>
								{columns.map((col) => (
									<th
										key={String(col.key)}
										className={`px-6 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider
                      ${col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : "text-left"}
                    `}
									>
										{col.header}
									</th>
								))}
							</tr>
						</thead>

						<tbody className="divide-y divide-gray-100">
							{data.map((item) => {
								const keyValue =
									typeof rowKey === "function" ? rowKey(item) : item[rowKey];

								return (
									<tr
										key={String(keyValue)}
										className={`hover:bg-gray-50 ${onRowClick ? "cursor-pointer" : ""}`}
										onClick={() => onRowClick?.(item)}
									>
										{columns.map((col) => (
											<td
												key={String(col.key)}
												className={`px-6 py-4 text-sm
                          ${col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : "text-left"}
                        `}
											>
												{col.render
													? col.render(item)
													: (item[col.key as keyof T] as ReactNode)}
											</td>
										))}
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>

			{/* ---------- MOBILE CARDS ---------- */}
			<div className="md:hidden space-y-4">
				{data.map((item) => {
					const keyValue =
						typeof rowKey === "function" ? rowKey(item) : item[rowKey];

					return (
						<div
							key={String(keyValue)}
							className={`rounded-2xl border border-slate-200/60 bg-linear-to-br from-white to-slate-50/60 p-4 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md ${onRowClick ? "cursor-pointer" : ""}`}
							onClick={() => onRowClick?.(item)}
						>
							<div className="divide-y divide-slate-100/80">
								{columns
									.filter((c) => !c.hideOnMobile)
									.map((col) => (
										<div
											key={String(col.key)}
											className="py-3 first:pt-0 last:pb-0 min-w-0"
										>
											{!col.hideHeaderOnMobile && (
												<div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
													{col.header}
												</div>
											)}
											<div className="mt-1 text-sm font-medium text-slate-900 min-w-0 break-words whitespace-normal">
												{col.render
													? col.render(item)
													: (item[col.key as keyof T] as ReactNode)}
											</div>
										</div>
									))}
							</div>
						</div>
					);
				})}
			</div>
		</>
	);
}
