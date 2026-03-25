interface Props {
	page: number;
	totalPages: number;
	onPrevious: () => void;
	onNext: () => void;
	className?: string;
}

export default function PaginationControls({
	page,
	totalPages,
	onPrevious,
	onNext,
	className,
}: Props) {
	const safeTotalPages = Math.max(1, totalPages);
	const safePage = Math.min(Math.max(1, page), safeTotalPages);

	return (
		<div className={`py-4 text-sm ${className ?? ""}`}>
			<div className="flex items-center justify-between gap-3">
				<button
					disabled={safePage === 1}
					onClick={onPrevious}
					className="px-3 py-1 rounded-lg border text-gray-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
					type="button"
				>
					Previous
				</button>

				<div className="flex-1 flex items-center justify-center text-gray-600 select-none">
					Page {safePage} of {safeTotalPages}
				</div>

				<button
					disabled={safePage === safeTotalPages}
					onClick={onNext}
					className="px-3 py-1 rounded-lg border text-gray-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
					type="button"
				>
					Next
				</button>
			</div>
		</div>
	);
}
