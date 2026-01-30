import { useState } from "react";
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

    if (isLoading) return <GlobalLoader />;
    if (!requests) return null;

    const filteredRequests =
        filter === "ALL"
            ? requests
            : requests.filter((r) => r.status === filter);

    return (
        <div className="space-y-6 max-w-7xl mx-auto px-3 sm:px-0">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 className="text-lg sm:text-xl font-semibold">
                        Employee Requests
                    </h2>
                    <p className="text-sm text-gray-600">
                        {requests.length} total requests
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
                {filteredRequests.map((req) => (
                    <HrRequestCard
                        key={req.id}
                        request={req}
                        onClick={() => setSelected(req)}
                    />
                ))}
            </div>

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
