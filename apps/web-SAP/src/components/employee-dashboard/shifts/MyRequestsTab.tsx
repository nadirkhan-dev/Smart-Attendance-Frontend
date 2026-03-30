import { useEffect, useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import type { RequestStatus } from "../types/shifts.types";
import { Clock, CircleCheckBig, CircleX, FileText } from "lucide-react";
import Button from "../../common/Button";
import Modal from "../../common/Modal";
import PaginationControls from "../../common/PaginationControls";
import Skeleton from "../../common/Skeleton";
import {
	shiftRequestKeys,
	useMyShiftRequests,
} from "../../../store/employee-dashboard/shifts/shifts.store";
import { shiftRequestsApi } from "../../../store/employee-dashboard/shifts/shifts.api";

type MyRequestsTabProps = {
	onNewRequest: () => void;
};

let hasShownMyRequestsSkeletonThisLoad = false;

function formatRequestedOn(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;

	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
	}).format(date);
}

function formatEffectiveFrom(value: string) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;

	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
		hour: "numeric",
		minute: "2-digit",
	}).format(date);
}

function MyRequestsSkeleton() {
	return (
		<div className="space-y-4" aria-busy="true">
			<div className="flex items-start justify-between">
				<div className="space-y-2">
					<Skeleton className="h-5 w-36" />
					<Skeleton className="h-4 w-52" />
				</div>
				<Skeleton className="h-10 w-32 rounded-lg" />
			</div>

			<div className="flex gap-2 flex-wrap">
				{Array.from({ length: 4 }).map((_, index) => (
					<Skeleton key={index} className="h-9 w-24 rounded-full" />
				))}
			</div>

			<div className="space-y-2 py-3">
				{Array.from({ length: 3 }).map((_, index) => (
					<div
						key={index}
						className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm space-y-3 sm:p-5"
					>
						<div className="flex items-start justify-between">
							<div className="flex items-center gap-3">
								<Skeleton className="h-9 w-9 rounded-full" />
								<div className="space-y-2">
									<Skeleton className="h-4 w-28" />
									<Skeleton className="h-3 w-40" />
								</div>
							</div>
							<Skeleton className="h-8 w-16 rounded-lg" />
						</div>

						<div className="flex items-center gap-3 rounded-xl p-3">
							<div className="flex-1 space-y-2">
								<Skeleton className="h-3 w-12" />
								<Skeleton className="h-4 w-28" />
								<Skeleton className="h-3 w-24" />
							</div>
							<Skeleton className="h-4 w-4 rounded" />
							<div className="flex-1 space-y-2">
								<Skeleton className="h-3 w-10" />
								<Skeleton className="h-4 w-28" />
								<Skeleton className="h-3 w-24" />
							</div>
						</div>

						<Skeleton className="h-4 w-56" />
					</div>
				))}
			</div>
		</div>
	);
}

export default function MyRequestsTab({ onNewRequest }: MyRequestsTabProps) {
	const [filter, setFilter] = useState<RequestStatus>("all");
	const [page, setPage] = useState(1);
	const [showTabSkeleton, setShowTabSkeleton] = useState(
		() => !hasShownMyRequestsSkeletonThisLoad
	);
	const [requestToDelete, setRequestToDelete] = useState<{
		id: string | number;
		fromName: string;
		toName: string;
	} | null>(null);
	const qc = useQueryClient();
	const requestsQuery = useMyShiftRequests();
	const requests = requestsQuery.data ?? [];
	const deleteMutation = useMutation({
		mutationFn: (id: string | number) => shiftRequestsApi.remove(id),
		onSuccess: () => {
			toast.success("Request deleted");
			setRequestToDelete(null);
			void qc.invalidateQueries({ queryKey: shiftRequestKeys.all });
		},
		onError: (err) => {
			toast.error(
				err instanceof Error ? err.message : "Failed to delete request"
			);
		},
	});

	const counts = useMemo(
		() => ({
			all: requests.length,
			pending: requests.filter((r) => r.status === "pending").length,
			approved: requests.filter((r) => r.status === "approved").length,
			rejected: requests.filter((r) => r.status === "rejected").length,
		}),
		[requests]
	);

	const filtered =
		filter === "all" ? requests : requests.filter((r) => r.status === filter);
	const perPage = 5;
	const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
	const paginatedRequests = useMemo(() => {
		const start = (page - 1) * perPage;
		return filtered.slice(start, start + perPage);
	}, [filtered, page]);

	const filterTabs: { id: RequestStatus; label: string }[] = [
		{ id: "all", label: `All (${counts.all})` },
		{ id: "pending", label: `Pending (${counts.pending})` },
		{ id: "approved", label: `Approved (${counts.approved})` },
		{ id: "rejected", label: `Rejected (${counts.rejected})` },
	];

	const statusConfig = {
		pending: {
			label: "Pending Review",
			bg: "bg-white",
			iconBg: "bg-amber-100",
			iconColor: "text-amber-500",
			textColor: "text-amber-600",
		},
		approved: {
			label: "Approved",
			bg: "bg-white",
			iconBg: "bg-emerald-100",
			iconColor: "text-emerald-500",
			textColor: "text-emerald-600",
		},
		rejected: {
			label: "Rejected",
			bg: "bg-white",
			iconBg: "bg-red-100",
			iconColor: "text-red-500",
			textColor: "text-red-600",
		},
	};

	useEffect(() => {
		if (!showTabSkeleton) return;

		const timeoutId = window.setTimeout(() => {
			hasShownMyRequestsSkeletonThisLoad = true;
			setShowTabSkeleton(false);
		}, 300);

		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [showTabSkeleton]);

	useEffect(() => {
		setPage(1);
	}, [filter]);

	useEffect(() => {
		setPage((currentPage) =>
			Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1))
		);
	}, [totalPages]);

	if (showTabSkeleton || (requestsQuery.isLoading && !requestsQuery.data)) {
		return <MyRequestsSkeleton />;
	}

	return (
		<>
			<div className="space-y-4 ">
				{/* Header */}
				<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
					<div>
						<h3 className="text-base font-semibold text-gray-900">
							My Shift Requests
						</h3>
						<p className="text-sm text-gray-500">
							Track your shift change requests
						</p>
					</div>
					<Button
						type="button"
						onClick={onNewRequest}
						variant="dark"
						className="w-full justify-center sm:w-auto"
					>
						<FileText className="w-4 h-4" />
						New Request
					</Button>
				</div>

				{/* Filter Pills */}
				<div className="flex gap-2 flex-wrap">
					{filterTabs.map((f) => (
						<button
							key={f.id}
							type="button"
							onClick={() => setFilter(f.id)}
							className={`cursor-pointer px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
								filter === f.id
									? "bg-black text-white"
									: "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
							}`}
						>
							{f.label}
						</button>
					))}
				</div>

				{/* Request Cards */}
				<div className="space-y-2.5 py-3 ">
					{requestsQuery.isLoading ? (
						<div className="space-y-2.5" aria-busy="true">
							{Array.from({ length: 3 }).map((_, index) => (
								<div
									key={index}
									className="rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 bg-white space-y-3"
								>
									<div className="flex items-start justify-between">
										<div className="flex items-center gap-3">
											<Skeleton className="w-9 h-9 rounded-full" />
											<div className="space-y-2">
												<Skeleton className="h-4 w-28" />
												<Skeleton className="h-3 w-40" />
											</div>
										</div>
										<Skeleton className="h-4 w-16" />
									</div>
									<div className="rounded-xl p-3 flex items-center gap-3">
										<div className="flex-1 space-y-2">
											<Skeleton className="h-3 w-12" />
											<Skeleton className="h-4 w-28" />
											<Skeleton className="h-3 w-24" />
										</div>
										<Skeleton className="h-4 w-4 rounded" />
										<div className="flex-1 space-y-2">
											<Skeleton className="h-3 w-10" />
											<Skeleton className="h-4 w-28" />
											<Skeleton className="h-3 w-24" />
										</div>
									</div>
									<div className="flex items-center gap-2">
										<Skeleton className="h-4 w-40" />
									</div>
								</div>
							))}
						</div>
					) : requestsQuery.isError ? (
						<div className="bg-white rounded-2xl border border-gray-100 p-6 text-center text-sm text-red-500">
							{requestsQuery.error instanceof Error
								? requestsQuery.error.message
								: "Failed to load requests"}
						</div>
					) : filtered.length === 0 ? (
						<div className="bg-white rounded-2xl  border-gray-100 p-6 text-center text-gray-400 text-sm">
							No requests found.
						</div>
					) : (
						paginatedRequests.map((req) => {
							const cfg = statusConfig[req.status];
							return (
								<div
									key={String(req.id)}
									className={`rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 space-y-3 ${cfg.bg}`}
								>
									{/* Top row */}
									<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
										<div className="flex items-center gap-3 min-w-0">
											<div
												className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center`}
											>
												{req.status === "pending" && (
													<Clock className={`w-4 h-4 ${cfg.iconColor}`} />
												)}
												{req.status === "approved" && (
													<CircleCheckBig
														className={`w-4 h-4 ${cfg.iconColor}`}
													/>
												)}
												{req.status === "rejected" && (
													<CircleX className={`w-4 h-4 ${cfg.iconColor}`} />
												)}
											</div>
											<div className="min-w-0">
												<p className={`text-sm font-semibold ${cfg.textColor}`}>
													{cfg.label}
												</p>
												<p className="text-xs text-gray-400 wrap-break-word">
													Requested on {formatRequestedOn(req.requestedOn)}
												</p>
											</div>
										</div>
										{req.status === "pending" && (
											<Button
												type="button"
												variant="red"
												disabled={deleteMutation.isPending}
												className="w-full justify-center sm:w-auto"
												onClick={() =>
													setRequestToDelete({
														id: req.id,
														fromName: req.from.name,
														toName: req.to.name,
													})
												}
											>
												Delete
											</Button>
										)}
									</div>

									{/* From â†’ To */}
									<div className="rounded-xl p-3 flex flex-col gap-3 sm:flex-row sm:items-center">
										<div className="flex-1 min-w-0">
											<p className="text-xs text-gray-400 mb-1">From</p>
											<p className="text-sm font-semibold text-gray-800 wrap-break-word">
												{req.from.name}
											</p>
											<p className="text-xs text-gray-500 wrap-break-word">
												{req.from.time}
											</p>
										</div>
										<svg
											className="h-4 w-4 text-gray-400 shrink-0 self-center rotate-90 sm:rotate-0"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<line x1="5" y1="12" x2="19" y2="12" strokeWidth="2" />
											<polyline points="12 5 19 12 12 19" strokeWidth="2" />
										</svg>
										<div className="flex-1 min-w-0">
											<p className="text-xs text-gray-400 mb-1">To</p>
											<p className="text-sm font-semibold text-gray-800 wrap-break-word">
												{req.to.name}
											</p>
											<p className="text-xs text-gray-500 wrap-break-word">
												{req.to.time}
											</p>
										</div>
									</div>

									{/* Effective date */}
									<div className="flex items-start gap-2 text-sm text-gray-500">
										<svg
											className="mt-0.5 h-4 w-4 shrink-0 text-gray-400"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
										>
											<rect
												x="3"
												y="4"
												width="18"
												height="18"
												rx="2"
												ry="2"
												strokeWidth="2"
											/>
											<line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
											<line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
											<line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
										</svg>
										<span className="leading-5">Effective from: </span>
										<span className="font-semibold text-gray-700 wrap-break-word leading-5">
											{formatEffectiveFrom(req.effectiveFrom)}
										</span>
									</div>

									{req.hrFeedback ? (
										<div className="rounded-xl border border-gray-100 bg-gray-50 px-3 py-2">
											<p className="text-xs font-medium uppercase tracking-wide text-gray-500">
												HR Feedback:
											</p>
											<p className="mt-1 text-sm leading-5 text-gray-700 wrap-break-word">
												{req.hrFeedback}
											</p>
										</div>
									) : null}
								</div>
							);
						})
					)}
				</div>

				{!requestsQuery.isLoading &&
				!requestsQuery.isError &&
				filtered.length > 0 ? (
					<PaginationControls
						page={page}
						totalPages={totalPages}
						onPrevious={() => setPage((currentPage) => currentPage - 1)}
						onNext={() => setPage((currentPage) => currentPage + 1)}
					/>
				) : null}
			</div>

			<Modal
				isOpen={Boolean(requestToDelete)}
				onClose={() => {
					if (deleteMutation.isPending) return;
					setRequestToDelete(null);
				}}
				title="Delete Request"
				size="sm"
				showHeaderBorder={false}
				headerClassName="px-5 pt-5 pb-2"
				bodyClassName="px-5 pt-1 pb-3"
				footerClassName="px-5 pt-2 pb-5"
				footer={
					<div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
						<Button
							type="button"
							variant="secondary"
							onClick={() => setRequestToDelete(null)}
							disabled={deleteMutation.isPending}
							className="w-full sm:w-28"
						>
							No
						</Button>
						<Button
							type="button"
							variant="dark"
							onClick={() => {
								if (!requestToDelete) return;
								deleteMutation.mutate(requestToDelete.id);
							}}
							disabled={deleteMutation.isPending || !requestToDelete}
							className="w-full sm:w-28"
						>
							{deleteMutation.isPending ? "Deleting..." : "Yes"}
						</Button>
					</div>
				}
			>
				<p className="text-sm leading-6 text-gray-600">
					Are you sure you want to delete this pending request
					{requestToDelete
						? ` from ${requestToDelete.fromName} to ${requestToDelete.toName}`
						: ""}
					?
				</p>
			</Modal>
		</>
	);
}
