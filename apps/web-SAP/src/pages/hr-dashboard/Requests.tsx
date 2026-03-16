import { useEffect, useState } from "react";
import toast from "react-hot-toast";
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
	const PER_PAGE = 5;

	useEffect(() => {
		setPage(1);
	}, [filter]);

	const allRequests = requests ?? [];

	const filteredRequests =
		filter === "ALL"
			? allRequests
			: allRequests.filter((r) => r.status === filter);

	const totalPages = Math.max(1, Math.ceil(filteredRequests.length / PER_PAGE));

	const paginatedRequests = filteredRequests.slice(
		(page - 1) * PER_PAGE,
		page * PER_PAGE
	);

	useEffect(() => {
		setPage((p) => Math.min(Math.max(p, 1), totalPages));
	}, [totalPages]);

	if (isLoading) return <HrDashboardRequestsSkeleton />;
	if (!requests) return null;

	return (
		<div className="w-full max-w-7xl mx-auto space-y-6 animate-[fadeSlideDown_.25s_ease-out]">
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
				<div className="overflow-x-auto pb-1">
					<div className="flex gap-2 sm:flex-wrap">
						{filterOptions.map((status) => (
							<button
								key={status}
								onClick={() => setFilter(status)}
								className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition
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
				{filteredRequests.length === 0 && (
					<div className="py-10 text-center text-sm text-gray-500">
						No requests found.
					</div>
				)}
			</div>

			{/* PAGINATION */}
			<div className="pt-4 text-sm">
				<div className="flex items-center justify-between gap-3">
					<button
						disabled={page === 1}
						onClick={() => setPage((p) => p - 1)}
						className="px-3 py-1 rounded-lg border text-gray-600 disabled:opacity-40"
					>
						Previous
					</button>

					<button
						disabled={page === totalPages}
						onClick={() => setPage((p) => p + 1)}
						className="px-3 py-1 rounded-lg border text-gray-600 disabled:opacity-40"
					>
						Next
					</button>
				</div>
			</div>

			{/* MODAL */}
			<HrRequestModal
				request={selected}
				isOpen={!!selected}
				isSubmitting={updateMutation.isPending}
				onClose={() => setSelected(null)}
				onApprove={(comment: string) => {
					if (!selected) return;
					updateMutation.mutate(
						{
							id: selected.id,
							status: "APPROVED",
							comment,
						},
						{
							onSuccess: () => {
								toast.success("Request approved");
								setSelected(null);
							},
							onError: (error) => {
								toast.error(
									(error as any)?.response?.data?.message ??
										(error as Error)?.message ??
										"Failed to approve request"
								);
							},
						}
					);
				}}
				onReject={(comment: string) => {
					if (!selected) return;
					updateMutation.mutate(
						{
							id: selected.id,
							status: "REJECTED",
							comment,
						},
						{
							onSuccess: () => {
								toast.success("Request rejected");
								setSelected(null);
							},
							onError: (error) => {
								toast.error(
									(error as any)?.response?.data?.message ??
										(error as Error)?.message ??
										"Failed to reject request"
								);
							},
						}
					);
				}}
			/>
		</div>
	);
}
