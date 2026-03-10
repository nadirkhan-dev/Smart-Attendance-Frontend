import { useState } from "react";
import Button from "../../common/Button";
import { useHrEmployeesStore } from "../../../store/hr-dashboard/hrEmployees.store";

export default function InviteEmployeeModal({ open, onClose }: any) {
    const { inviteEmployee } = useHrEmployeesStore();

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        role: "USER",
        contact: "",
    });

    if (!open) return null;

    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        try {
            await inviteEmployee(form);
            onClose();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        // Overlay
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose} // ✅ outside click closes modal
        >
            {/* Modal Card */}
            <div
                className="bg-white border border-gray-200 rounded-2xl shadow-xl w-full max-w-2xl"
                onClick={(e) => e.stopPropagation()} // ✅ prevent closing when clicking inside
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                    <h2 className="text-xl font-semibold text-gray-900">
                        Invite Employee
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-800 text-lg"
                    >
                        ✕
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div>
                            <label className="text-sm font-medium text-gray-700">
                                Employee Name
                            </label>
                            <input
                                name="name"
                                placeholder="Ali Khan"
                                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 focus:outline-none"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">
                                Email Address
                            </label>
                            <input
                                name="email"
                                type="email"
                                placeholder="ali@company.com"
                                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 focus:outline-none"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">
                                Department
                            </label>
                            <input
                                name="department"
                                placeholder="Engineering"
                                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 focus:outline-none"
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">
                                Contact Number
                            </label>
                            <input
                                name="contact"
                                placeholder="03001234567"
                                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 focus:outline-none"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="text-sm font-medium text-gray-700">
                                Role
                            </label>
                            <select
                                name="role"
                                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-gray-900 focus:outline-none"
                                onChange={handleChange}
                            >
                                <option value="USER">Employee</option>
                                <option value="HR">HR</option>
                            </select>
                        </div>

                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">

                        <Button
                            variant="secondary"
                            type="button"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="dark"
                            type="submit"
                        >
                            Send Invitation
                        </Button>

                    </div>

                </form>
            </div>
        </div>
    );
}