import { useState } from "react";
import Button from "../../common/Button";
import { useBulkUpdateAttendance, BulkUpdatePayload } from "../../../store/hr-dashboard/hrAttendance.store";

interface Props {
    visible: boolean;
    onClose: () => void;
    selectedUserIds: string[];
}

type AttendanceStatus = "Present" | "Absent" | "Late" | "Missing Checkout" | "";
type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export default function BulkEditModal({ visible, onClose, selectedUserIds }: Props) {
    const [department, setDepartment] = useState("");
    const [location, setLocation] = useState("");
    const [status, setStatus] = useState<AttendanceStatus>("");

    const mutation = useBulkUpdateAttendance();

    if (!visible) return null;

    const statusMap: Record<Exclude<AttendanceStatus, "">, UserStatus> = {
        Present: "ACTIVE",
        Absent: "INACTIVE",
        Late: "ACTIVE",
        "Missing Checkout": "SUSPENDED",
    };

    const handleSave = () => {
        if (!selectedUserIds.length) return alert("No users selected");
        if (!department && !location && !status) return alert("Nothing to update");

        const payload: BulkUpdatePayload = {
            updates: selectedUserIds.map((id) => ({
                id,
                data: {
                    department: department || undefined,
                    location: location || undefined,
                    status: status ? statusMap[status] : undefined,
                },
            })),
        };

        mutation.mutate(payload, {
            onSuccess: () => onClose(),
        });
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4">
                <h2 className="text-lg font-semibold">Bulk Edit Employees</h2>

                <input
                    placeholder="Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />

                <input
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as AttendanceStatus)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                    <option value="">Select Status</option>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                    <option value="Missing Checkout">Missing Checkout</option>
                </select>

                <div className="flex justify-end gap-2">
                    <Button variant="secondary" onClick={onClose} disabled={mutation.isPending}>
                        Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={mutation.isPending}>
                        {mutation.isPending ? "Saving..." : "Save"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
