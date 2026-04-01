import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import Button from "../../components/common/Button";
import PaginationControls from "../../components/common/PaginationControls";
import RequestCard from "../../components/employee-dashboard/wfh/RequestCard";
import RequestWFHModal from "../../components/employee-dashboard/wfh/RequestWFHModal";
import type { WFHModalOutput } from "../../store/employee-dashboard/wfh/wfh.type";
import toast from "react-hot-toast";
import {
	useMyWfhRequests,
	useCreateWfh,
} from "../../store/employee-dashboard/wfh/wfh.store";
import Skeleton from "../../components/common/Skeleton";

function WfhRequestsSkeleton() {
	return (
		<div className="space-y-6" aria-busy="true">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="space-y-2">
					<Skeleton className="h-7 w-64" />
					<Skeleton className="h-4 w-32" />
				</div>
				<Skeleton className="h-10 w-full rounded-lg sm:w-36" />
			</div>

			<div className="space-y-4">
				{Array.from({ length: 4 }).map((_, index) => (
					<div
						key={index}
						className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100"
					>
						<div className="flex items-center justify-between gap-3">
							<div className="space-y-2 min-w-0">
								<Skeleton className="h-4 w-44" />
								<Skeleton className="h-3 w-64 max-w-[70vw]" />
							</div>
							<Skeleton className="h-7 w-20 rounded-full shrink-0" />
						</div>

						<div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
							<Skeleton className="h-4 w-28" />
							<Skeleton className="h-4 w-28" />
							<Skeleton className="h-4 w-28 hidden sm:block" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

export default function WFHRequests() {
	const [isWFHModalOpen, setIsWFHModalOpen] = useState(false);
	const [page, setPage] = useState(1);

	const { data: requests = [], isLoading } = useMyWfhRequests();
	const createWfh = useCreateWfh();
	const perPage = 5;
	const totalPages = Math.max(1, Math.ceil(requests.length / perPage));
	const paginatedRequests = useMemo(() => {
		const start = (page - 1) * perPage;
		return requests.slice(start, start + perPage);
	}, [page, requests]);

	useEffect(() => {
		setPage((currentPage) =>
			Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1))
		);
	}, [totalPages]);

	const toDateOnly = (value?: string | null) => {
		if (!value) return "";
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return "";
		return date.toISOString().slice(0, 10);
	};

	const handleSubmit = async (data: WFHModalOutput) => {
		const start = toDateOnly(data.startDate);
		const end = toDateOnly(data.endDate ?? data.startDate);

		const alreadyExists = requests.some((r) => {
			const rStart = toDateOnly(r.startDate);
			const rEnd = toDateOnly(r.endDate ?? r.startDate);
			return start <= rEnd && end >= rStart;
		});

		if (alreadyExists) {
			toast("WFH request already exists for selected date(s)");
			return false;
		}

		try {
			await createWfh.mutateAsync({
				...data,
				endDate: data.endDate ?? data.startDate,
			});

			toast.success("WFH request submitted successfully.");

			setIsWFHModalOpen(false);
			return true;
		} catch (err: any) {
			console.error(err);
			const message = err?.message || "Something went wrong";
			if (/already exists|duplicate|overlap|conflict/i.test(message)) {
				toast("WFH request already exists for selected date(s)");
				return false;
			}
			toast.error(message);
			return false;
		}
	};

	return (
		<div className="space-y-6 ">
			{isLoading ? (
				<WfhRequestsSkeleton />
			) : (
				<>
					{/* Header */}
					<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
						<div>
							<h2 className="text-xl font-semibold">Work From Home Requests</h2>
							<p className="text-sm text-gray-600">
								{requests.length} total requests
							</p>
						</div>

						<Button
							variant="dark"
							onClick={() => setIsWFHModalOpen(true)}
							className="w-full sm:w-auto flex items-center justify-center gap-2"
						>
							<Plus className="w-4 h-4" />
							Request WFH
						</Button>
					</div>

					{/* Empty State */}
					{requests.length === 0 && (
						<div className="bg-white rounded-2xl p-10 sm:p-12 text-center text-gray-600">
							No WFH requests found
						</div>
					)}

					{/* Requests List */}
					<div className="space-y-4">
						{paginatedRequests.map((req) => (
							<RequestCard key={req.id} request={req} />
						))}
					</div>

					{requests.length > 0 ? (
						<PaginationControls
							page={page}
							totalPages={totalPages}
							onPrevious={() => setPage((currentPage) => currentPage - 1)}
							onNext={() => setPage((currentPage) => currentPage + 1)}
						/>
					) : null}
				</>
			)}

			{/* Modal */}
			<RequestWFHModal
				isOpen={isWFHModalOpen}
				onClose={() => setIsWFHModalOpen(false)}
				onSubmit={handleSubmit}
			/>
		</div>
	);
}
