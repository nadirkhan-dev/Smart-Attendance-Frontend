import { useEffect, useState } from "react";
import HrRequestCard from "../../components/hr-dashboard/requests/HrRequestCard";
import HrRequestModal from "../../components/hr-dashboard/requests/HrRequestModal";
import {
	useHrRequests,
	useUpdateHrRequestStatus,
} from "../../store/hr-dashboard/requests/hr-requests.hooks";
import type { HrRequest } from "../../store/hr-dashboard/requests/hr-requests.type";
import { HrDashboardRequestsSkeleton } from "../../components/hr-dashboard/skeletons/HrDashboardSkeletons";

export default function HrRequests() {
	const { data: requests, isLoading } = useHrRequests();
	const updateMutation = useUpdateHrRequestStatus();

	const [selected, setSelected] = useState<HrRequest | null>(null);
	const [filter, setFilter] = useState<
		"ALL" | "PENDING" | "APPROVED" | "REJECTED"
	>("ALL");
	const filterOptions = ["ALL", "PENDING", "APPROVED", "REJECTED"] as const;

	const [page, setPage] = useState(1);
	const PER_PAGE = 10;

	useEffect(() => {
		setPage(1);
	}, [filter]);

	if (isLoading) return <HrDashboardRequestsSkeleton />;
	if (!requests) return null;

	const filteredRequests =
		filter === "ALL" ? requests : requests.filter((r) => r.status === filter);

	const totalPages = Math.ceil(filteredRequests.length / PER_PAGE);

	const paginatedRequests = filteredRequests.slice(
		(page - 1) * PER_PAGE,
		page * PER_PAGE
	);

	return (
		<div className="border border-gray-200 rounded-xl bg-white p-4 space-y-3">
			{/* HEADER */}
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div>
					<h2 className="text-lg sm:text-xl font-semibold">
						Employee Requests
					</h2>
					<p className="text-sm text-gray-600">
						{filteredRequests.length} total requests
					</p>
				</div>

				{/* FILTER CHIPS */}
				<div className="flex flex-wrap gap-2">
					{filterOptions.map((status) => (
						<button
							key={status}
							onClick={() => setFilter(status)}
							className={`px-4 py-2 rounded-full text-sm font-medium transition
                ${
									filter === status
										? "bg-gray-900 text-white"
										: "bg-gray-100 text-gray-600 hover:bg-gray-200"
								}`}
						>
							{status}
						</button>
					))}
				</div>
			</div>

			{/* REQUEST LIST */}
			<div className="space-y-4">
				{paginatedRequests.map((request) => (
					<HrRequestCard
						key={request.id}
						request={request}
						onClick={() => setSelected(request)}
					/>
				))}
			</div>

			{/* PAGINATION */}
			{totalPages > 1 && (
				<div className="flex justify-between items-center pt-4 text-sm">
					<span className="text-gray-500">
						Page {page} of {totalPages}
					</span>

					<div className="flex gap-2">
						<button
							disabled={page === 1}
							onClick={() => setPage((p) => p - 1)}
							className="px-3 py-1 rounded-lg border disabled:opacity-40"
						>
							Prev
						</button>

						<button
							disabled={page === totalPages}
							onClick={() => setPage((p) => p + 1)}
							className="px-3 py-1 rounded-lg border disabled:opacity-40"
						>
							Next
						</button>
					</div>
				</div>
			)}

			{/* MODAL */}
			<HrRequestModal
				request={selected}
				isOpen={!!selected}
				onClose={() => setSelected(null)}
				onApprove={(comment: string) => {
					updateMutation.mutate({
						id: selected!.id,
						status: "APPROVED",
						comment,
					});
					setSelected(null);
				}}
				onReject={(comment: string) => {
					updateMutation.mutate({
						id: selected!.id,
						status: "REJECTED",
						comment,
					});
					setSelected(null);
				}}
			/>
		</div>
	);
}
