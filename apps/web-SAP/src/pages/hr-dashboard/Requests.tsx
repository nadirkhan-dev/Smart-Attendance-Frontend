import { useEffect, useState } from "react";
import HrRequestCard from "../../components/hr-dashboard/requests/HrRequestCard";
import HrRequestModal from "../../components/hr-dashboard/requests/HrRequestModal";
import {
    useHrRequests,
    useUpdateHrRequestStatus,
} from "../../store/hr-dashboard/requests/hr-requests.hooks";
import type { HrRequest } from "../../store/hr-dashboard/requests/hr-requests.type";
import GlobalLoader from "../../components/common/GlobalLoader";

export default function HrRequests() {
    const { data: requests, isLoading } = useHrRequests();
    const updateMutation = useUpdateHrRequestStatus();

    const [selected, setSelected] = useState<HrRequest | null>(null);
    const [filter, setFilter] =
        useState<"ALL" | "PENDING" | "APPROVED" | "REJECTED">("ALL");

    const [page, setPage] = useState(1);
    const PER_PAGE = 10;



    useEffect(() => {
        setPage(1);
    }, [filter]);

    if (isLoading) return <GlobalLoader />;
    if (!requests) return null;

    const filteredRequests =
        filter === "ALL"
            ? requests
            : requests.filter((r) => r.status === filter);

    const totalPages = Math.ceil(filteredRequests.length / PER_PAGE);

    const paginatedRequests = filteredRequests.slice(
        (page - 1) * PER_PAGE,
        page * PER_PAGE
    );


    return (
        <div className="space-y-6 max-w-7xl mx-auto px-3 sm:px-0">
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
                    {["ALL", "PENDING", "APPROVED", "REJECTED"].map((s) => (
                        <button
                            key={s}
                            onClick={() => setFilter(s as any)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition
                ${filter === s
                                    ? "bg-gray-900 text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* REQUEST LIST */}
            <div className="space-y-4">
                {paginatedRequests.map((req) => (
                    <HrRequestCard
                        key={req.id}
                        request={req}
                        onClick={() => setSelected(req)}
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
