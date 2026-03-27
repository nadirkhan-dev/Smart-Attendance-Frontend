import { useEffect, useMemo, useState } from "react";
import DataTable, { type Column, type TableData } from "../common/Table";
import PaginationControls from "./PaginationControls";

interface Props<T extends TableData> {
	columns: Column<T>[];
	data: T[];
	rowKey: keyof T | ((item: T) => string | number);
	perPage?: number;
	emptyMessage?: string;
	tableContainerClassName?: string;
	className?: string;
	onRowClick?: (item: T) => void;
}

export default function PaginatedTable<T extends TableData>({
	columns,
	data,
	rowKey,
	perPage = 10,
	emptyMessage,
	tableContainerClassName,
	className,
	onRowClick,
}: Props<T>) {
	const [page, setPage] = useState(1);

	const safePerPage = Math.max(1, perPage);
	const totalPages = Math.max(1, Math.ceil(data.length / safePerPage));

	useEffect(() => {
		setPage((p) => Math.min(Math.max(p, 1), Math.max(totalPages, 1)));
	}, [totalPages]);

	const paginated = useMemo(() => {
		const start = (page - 1) * safePerPage;
		return data.slice(start, start + safePerPage);
	}, [data, page, safePerPage]);

	return (
		<div className={`flex  flex-col h-full min-h-0 ${className ?? ""}`}>
			<div className={tableContainerClassName}>
				<div className="flex-1 min-h-0 overflow-auto">
					<DataTable
						columns={columns}
						data={paginated}
						rowKey={rowKey}
						emptyMessage={emptyMessage}
						onRowClick={onRowClick}
					/>
				</div>
			</div>

			{/* Pagination (matches pages/hr-dashboard/Requests.tsx) */}
			<div className="shrink-0">
				<PaginationControls
					page={page}
					totalPages={totalPages}
					onPrevious={() => setPage((p) => p - 1)}
					onNext={() => setPage((p) => p + 1)}
				/>
			</div>
		</div>
	);
}
