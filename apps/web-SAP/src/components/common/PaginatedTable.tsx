import { useEffect, useMemo, useState } from "react";
import DataTable, { type Column, type TableData } from "../common/Table";

interface Props<T extends TableData> {
	columns: Column<T>[];
	data: T[];
	rowKey: keyof T | ((item: T) => string | number);
	perPage?: number;
	emptyMessage?: string;
	className?: string;
}

export default function PaginatedTable<T extends TableData>({
	columns,
	data,
	rowKey,
	perPage = 10,
	emptyMessage,
	className,
}: Props<T>) {
	const [page, setPage] = useState(1);

	const totalPages = Math.ceil(data.length / perPage);

	useEffect(() => {
		setPage((p) => Math.min(Math.max(p, 1), Math.max(totalPages, 1)));
	}, [totalPages]);

	const paginated = useMemo(() => {
		const start = (page - 1) * perPage;
		return data.slice(start, start + perPage);
	}, [data, page, perPage]);

	return (
		<div className={`flex  flex-col h-full min-h-0 ${className ?? ""}`}>
			<div className="flex-1 min-h-0 overflow-auto">
				<DataTable
					columns={columns}
					data={paginated}
					rowKey={rowKey}
					emptyMessage={emptyMessage}
				/>
			</div>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className="shrink-0 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
					<span className="text-gray-500 text-center sm:text-left">
						Page {page} of {totalPages}
					</span>

					<div className="flex flex-col sm:flex-row items-center gap-2 justify-center sm:justify-start">
						<button
							disabled={page === 1}
							onClick={() => setPage((p) => p - 1)}
							className="px-3 py-1 w-full sm:w-auto rounded-lg border text-gray-600 disabled:opacity-40"
						>
							Prev
						</button>

						<button
							disabled={page === totalPages}
							onClick={() => setPage((p) => p + 1)}
							className="px-3 py-1 w-full sm:w-auto rounded-lg border text-gray-600 disabled:opacity-40"
						>
							Next
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
