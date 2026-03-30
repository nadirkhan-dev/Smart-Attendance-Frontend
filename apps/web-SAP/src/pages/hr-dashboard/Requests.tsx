import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import HrRequestCard from "../../components/hr-dashboard/requests/HrRequestCard";
import HrRequestModal from "../../components/hr-dashboard/requests/HrRequestModal";
import {
	useHrRequests,
	useUpdateHrRequestStatus,
} from "../../store/hr-dashboard/requests/hr-requests.hooks";
import {
	useReviewShiftRequest,
	useShiftRequests,
} from "../../store/hr-dashboard/requests/shift-requests.hooks";
import type { HrRequest } from "../../store/hr-dashboard/requests/hr-requests.type";
import { HrDashboardRequestsSkeleton } from "../../components/hr-dashboard/skeletons/HrDashboardSkeletons";
import PaginationControls from "../../components/common/PaginationControls";

type AnyRecord = Record<string, unknown>;

function isRecord(value: unknown): value is AnyRecord {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

const STORAGE_KEYS = {
	filter: "sap.hrRequests.filter",
	sourceFilter: "sap.hrRequests.sourceFilter",
} as const;

function safeGetStorageItem(key: string): string | null {
	try {
		if (typeof window === "undefined") return null;
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function safeSetStorageItem(key: string, value: string) {
	try {
		if (typeof window === "undefined") return;
		window.localStorage.setItem(key, value);
	} catch {
		// ignore
	}
}

function normalizeSourceFilter(value: unknown): "all" | "wfh" | "shift" {
	if (value === "all" || value === "wfh" || value === "shift") return value;
	return "all";
}

function normalizeStatusFilter(
	value: unknown
): "ALL" | "PENDING" | "APPROVED" | "REJECTED" {
	if (
		value === "ALL" ||
		value === "PENDING" ||
		value === "APPROVED" ||
		value === "REJECTED"
	)
		return value;
	return "PENDING";
}

function coerceString(value: unknown, fallback = ""): string {
	if (typeof value === "string" && value.trim()) return value;
	if (typeof value === "number") return String(value);
	return fallback;
}

function normalizeShiftStatus(value: unknown): HrRequest["status"] {
	const unwrap = (input: unknown): unknown => {
		if (typeof input === "boolean") return input ? "APPROVED" : "PENDING";
		if (!isRecord(input)) return input;
		return (
			input["status"] ??
			input["value"] ??
			input["name"] ??
			input["label"] ??
			input
		);
	};

	const raw = coerceString(unwrap(value), "").trim().toUpperCase();
	if (raw === "APPROVED" || raw === "REJECTED" || raw === "PENDING") return raw;
	if (raw.includes("APPROV")) return "APPROVED";
	if (raw.includes("REJECT") || raw.includes("DECLIN") || raw.includes("DENY"))
		return "REJECTED";
	if (raw.includes("CANCEL") || raw.includes("DELETE")) return "REJECTED";
	if (raw.includes("PEND")) return "PENDING";
	return "PENDING";
}

function normalizeWfhRequests(rows: unknown[]): HrRequest[] {
	return rows.map((row) => {
		const r = isRecord(row) ? row : ({} as AnyRecord);
		const userValue = r["user"] ?? r["employee"] ?? r["requestedBy"];
		const createdAt =
			coerceString(r["createdAt"]) ||
			coerceString(r["created_at"]) ||
			coerceString(r["requestedAt"]) ||
			new Date().toISOString();

		const userRecord = isRecord(userValue) ? userValue : ({} as AnyRecord);

		const user = {
			id: coerceString(
				userRecord["id"] ?? userRecord["_id"] ?? r["userId"] ?? r["employeeId"],
				"-"
			),
			name: coerceString(
				userRecord["name"] ?? r["userName"] ?? r["name"],
				"Unknown"
			),
			email: coerceString(userRecord["email"] ?? r["userEmail"], "-"),
		};

		const startDate =
			coerceString(r["startDate"]) ||
			coerceString(r["fromDate"]) ||
			coerceString(r["date"]) ||
			createdAt;
		const endDate =
			coerceString(r["endDate"]) ||
			coerceString(r["toDate"]) ||
			coerceString(r["date"]) ||
			startDate;

		return {
			id: coerceString(r["id"] ?? r["_id"], createdAt),
			user,
			type: "WFH",
			reason:
				coerceString(r["reason"]) ||
				coerceString(r["message"]) ||
				coerceString(r["note"]) ||
				"WFH request",
			startDate,
			endDate,
			status: normalizeShiftStatus(
				r["status"] ?? r["approvalStatus"] ?? r["approved"] ?? r["isApproved"]
			),
			createdAt,
			hrComment: coerceString(
				r["hrComment"] ?? r["comment"] ?? r["hrFeedback"]
			),
			actionable: true,
			source: "wfh",
		};
	});
}

function normalizeShiftRequests(rows: unknown[]): HrRequest[] {
	return rows.map((row) => {
		const r = isRecord(row) ? row : ({} as AnyRecord);
		const userValue = r["user"];
		const employeeValue = r["employee"];
		const createdAt =
			coerceString(r["createdAt"]) ||
			coerceString(r["created_at"]) ||
			new Date().toISOString();

		const userRecord = isRecord(userValue)
			? userValue
			: isRecord(employeeValue)
				? employeeValue
				: ({} as AnyRecord);

		const user = {
			id: coerceString(
				userRecord["id"] ?? userRecord["_id"] ?? r["userId"],
				"-"
			),
			name: coerceString(
				userRecord["name"] ?? r["userName"] ?? r["name"],
				"Unknown"
			),
			email: coerceString(userRecord["email"] ?? r["userEmail"], "-"),
		};

		const startDate =
			coerceString(r["startDate"]) ||
			coerceString(r["date"]) ||
			coerceString(r["requestedDate"]) ||
			createdAt;
		const endDate = coerceString(r["endDate"]) || startDate;

		return {
			id: coerceString(r["id"] ?? r["_id"], createdAt),
			user,
			type: "SHIFT",
			reason:
				coerceString(r["reason"]) ||
				coerceString(r["message"]) ||
				coerceString(r["note"]) ||
				"Shift request",
			startDate,
			endDate,
			status: normalizeShiftStatus(
				r["status"] ?? r["approvalStatus"] ?? r["approved"] ?? r["isApproved"]
			),
			createdAt,
			actionable: true,
			source: "shift",
		};
	});
}

export default function HrRequests() {
	const wfhQuery = useHrRequests();
	const shiftQuery = useShiftRequests();

	const requests = wfhQuery.data;
	const shiftRows = shiftQuery.data ?? [];
	const showSkeleton =
		wfhQuery.isLoading ||
		shiftQuery.isLoading ||
		((wfhQuery.isFetching || shiftQuery.isFetching) &&
			!wfhQuery.data &&
			!shiftQuery.data);
	const updateMutation = useUpdateHrRequestStatus();
	const reviewShiftMutation = useReviewShiftRequest();

	const [selected, setSelected] = useState<HrRequest | null>(null);
	const [sourceFilter, setSourceFilter] = useState<"all" | "wfh" | "shift">(
		() => normalizeSourceFilter(safeGetStorageItem(STORAGE_KEYS.sourceFilter))
	);
	const [filter, setFilter] = useState<
		"ALL" | "PENDING" | "APPROVED" | "REJECTED"
	>(() => normalizeStatusFilter(safeGetStorageItem(STORAGE_KEYS.filter)));
	const filterRef = useRef<HTMLDivElement>(null);
	const [isFilterOpen, setIsFilterOpen] = useState(false);

	const filterOptions = [
		{ value: "ALL", label: "All" },
		{ value: "PENDING", label: "Pending" },
		{ value: "APPROVED", label: "Approved" },
		{ value: "REJECTED", label: "Rejected" },
	] as const;

	const activeFilterLabel =
		filterOptions.find((o) => o.value === filter)?.label ?? "All";

	const [page, setPage] = useState(1);
	const PER_PAGE = 5;

	useEffect(() => {
		safeSetStorageItem(STORAGE_KEYS.sourceFilter, sourceFilter);
	}, [sourceFilter]);

	useEffect(() => {
		safeSetStorageItem(STORAGE_KEYS.filter, filter);
	}, [filter]);

	useEffect(() => {
		setPage(1);
	}, [filter, sourceFilter]);

	useEffect(() => {
		if (!isFilterOpen) return;

		const onMouseDown = (event: MouseEvent) => {
			const target = event.target as Node;

			if (isFilterOpen && filterRef.current) {
				if (!filterRef.current.contains(target)) setIsFilterOpen(false);
			}
		};

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== "Escape") return;
			setIsFilterOpen(false);
		};

		document.addEventListener("mousedown", onMouseDown);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", onMouseDown);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isFilterOpen]);

	const shiftRequests = useMemo(
		() => normalizeShiftRequests(shiftRows),
		[shiftRows]
	);
	const wfhRequests = useMemo(
		() => normalizeWfhRequests(requests ?? []),
		[requests]
	);

	const allRequests = useMemo(() => {
		const combined = [...wfhRequests, ...shiftRequests];
		return combined.sort((a, b) => {
			const aMs = Date.parse(a.createdAt);
			const bMs = Date.parse(b.createdAt);
			if (!Number.isNaN(aMs) && !Number.isNaN(bMs)) return bMs - aMs;
			return String(b.createdAt).localeCompare(String(a.createdAt));
		});
	}, [shiftRequests, wfhRequests]);

	const filteredRequests = (
		filter === "ALL"
			? allRequests
			: allRequests.filter((r) => r.status === filter)
	).filter((r) => {
		if (sourceFilter === "all") return true;
		const source = r.source ?? "wfh";
		if (sourceFilter === "shift") return source === "shift";
		if (sourceFilter === "wfh") return source === "wfh";
		return true;
	});

	const totalPages = Math.max(1, Math.ceil(filteredRequests.length / PER_PAGE));

	const paginatedRequests = filteredRequests.slice(
		(page - 1) * PER_PAGE,
		page * PER_PAGE
	);

	useEffect(() => {
		setPage((p) => Math.min(Math.max(p, 1), totalPages));
	}, [totalPages]);

	if (showSkeleton) return <HrDashboardRequestsSkeleton />;

	return (
		<div className="w-full  mx-auto space-y-6">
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
				<div className="pb-1">
					<div className="flex flex-wrap items-center gap-2">
						<button
							type="button"
							onClick={() => {
								setSourceFilter("wfh");
								setFilter("ALL");
								setIsFilterOpen(false);
							}}
							className={`w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${
								sourceFilter === "wfh"
									? "bg-gray-900 text-white"
									: "bg-gray-100 text-gray-700 hover:bg-gray-200"
							}`}
						>
							WFH
						</button>

						<button
							type="button"
							onClick={() => {
								setSourceFilter("shift");
								setFilter("ALL");
								setIsFilterOpen(false);
							}}
							className={`w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap px-4 py-2 rounded-full text-md font-medium transition ${
								sourceFilter === "shift"
									? "bg-gray-900 text-white"
									: "bg-gray-100 text-gray-700 hover:bg-gray-200"
							}`}
						>
							Shifts
						</button>
						<div ref={filterRef} className="relative w-full sm:w-auto">
							<button
								type="button"
								onClick={() => setIsFilterOpen((p) => !p)}
								className={`w-full sm:w-auto inline-flex items-center justify-between gap-2 whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition ${
									filter === "ALL"
										? "bg-gray-900 text-white"
										: "bg-gray-100 text-gray-700 hover:bg-gray-200"
								}`}
								aria-haspopup="menu"
								aria-expanded={isFilterOpen}
							>
								<span>{activeFilterLabel}</span>
								<svg
									className={`h-4 w-4 transition-transform ${
										isFilterOpen ? "rotate-180" : ""
									}`}
									viewBox="0 0 20 20"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fillRule="evenodd"
										d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08z"
										clipRule="evenodd"
									/>
								</svg>
							</button>

							{isFilterOpen ? (
								<div
									role="menu"
									aria-label="Filter requests"
									className="absolute right-0 mt-2 w-44 rounded-2xl border border-gray-200 bg-white shadow-xl ring-1 ring-black/5 overflow-hidden z-20"
								>
									{filterOptions.map((option) => (
										<button
											key={option.value}
											type="button"
											role="menuitem"
											onClick={() => {
												setFilter(option.value);
												setIsFilterOpen(false);
											}}
											className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
												filter === option.value
													? "bg-gray-100 text-gray-900 font-semibold"
													: "text-gray-700 hover:bg-gray-50"
											}`}
										>
											{option.label}
										</button>
									))}
								</div>
							) : null}
						</div>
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
			<PaginationControls
				page={page}
				totalPages={totalPages}
				onPrevious={() => setPage((p) => p - 1)}
				onNext={() => setPage((p) => p + 1)}
			/>

			{/* MODAL */}
			<HrRequestModal
				request={selected}
				isOpen={!!selected}
				isSubmitting={updateMutation.isPending || reviewShiftMutation.isPending}
				onClose={() => setSelected(null)}
				onApprove={(comment: string) => {
					if (!selected) return;
					if (selected.source === "shift") {
						reviewShiftMutation.mutate(
							{ id: selected.id, status: "APPROVED", hrFeedback: comment },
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
						return;
					}

					updateMutation.mutate(
						{ id: selected.id, status: "APPROVED", comment },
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
					if (selected.source === "shift") {
						reviewShiftMutation.mutate(
							{ id: selected.id, status: "REJECTED", hrFeedback: comment },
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
						return;
					}

					updateMutation.mutate(
						{ id: selected.id, status: "REJECTED", comment },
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
