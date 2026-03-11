import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";
import { useHrEmployeesStore } from "../../../store/hr-dashboard/hrEmployees.store";
import { useAuthStore } from "../../../store/auth/auth.store";
import type { Employee } from "../types/employeeTypes";

export default function EmployeeActions({ employee }: { employee: Employee }) {
    const { deleteUser, updateUser, updateUserRole } = useHrEmployeesStore();
    const currentRole = useAuthStore((s) => s.user?.role ?? "USER");
    const canAssignPrivilegedRoles = currentRole === "ADMIN";

    const roleOptions = canAssignPrivilegedRoles
        ? ["USER", "HR", "MANAGER", "ADMIN"]
        : ["USER"];
    const [open, setOpen] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showUpdateNameModal, setShowUpdateNameModal] = useState(false);
    const [showUpdateRoleModal, setShowUpdateRoleModal] = useState(false);
    const [newName, setNewName] = useState(employee.name);
    const [newRole, setNewRole] = useState(employee.role);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const deleteModalRef = useRef<HTMLDivElement>(null);
    const updateNameModalRef = useRef<HTMLDivElement>(null);
    const updateRoleModalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            if (dropdownRef.current && !dropdownRef.current.contains(target)) {
                setOpen(false);
            }
            if (deleteModalRef.current && !deleteModalRef.current.contains(target)) {
                setShowDeleteModal(false);
            }
            if (updateNameModalRef.current && !updateNameModalRef.current.contains(target)) {
                setShowUpdateNameModal(false);
            }
            if (updateRoleModalRef.current && !updateRoleModalRef.current.contains(target)) {
                setShowUpdateRoleModal(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleDelete = () => {
        deleteUser(employee.id);
        setShowDeleteModal(false);
    };

    const handleUpdateName = () => {
        if (newName.trim()) {
            updateUser(employee.id, { name: newName });
            setShowUpdateNameModal(false);
        }
    };

    const handleUpdateRole = () => {
        if (newRole.trim()) {
            updateUserRole(employee.id, newRole);
            setShowUpdateRoleModal(false);
        }
    };

    return (
        <>
            {/* ---------- ACTION DROPDOWN ---------- */}
            <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => setOpen(!open)}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                </button>

                {open && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                        <button
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                            onClick={() => {
                                setNewName(employee.name);
                                setShowUpdateNameModal(true);
                                setOpen(false);
                            }}
                        >
                            Update User
                        </button>

                        <button
                            className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                            onClick={() => {
                                const nextRole = roleOptions.includes(employee.role)
                                    ? employee.role
                                    : roleOptions[0] ?? "USER";
                                setNewRole(nextRole);
                                setShowUpdateRoleModal(true);
                                setOpen(false);
                            }}
                        >
                            Update Role
                        </button>

                        <button
                            className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 text-sm"
                            onClick={() => {
                                setShowDeleteModal(true);
                                setOpen(false);
                            }}
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>

            {/* ---------- DELETE CONFIRMATION MODAL ---------- */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div ref={deleteModalRef} className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Employee</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete <span className="font-medium">{employee.name}</span>?
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                                Yes
                            </button>
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                                No
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ---------- UPDATE NAME MODAL ---------- */}
            {showUpdateNameModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div ref={updateNameModalRef} className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Employee Name</h3>
                        <input
                            type="text"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 text-sm"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                        />
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button
                                onClick={handleUpdateName}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                Save
                            </button>
                            <button
                                onClick={() => setShowUpdateNameModal(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ---------- UPDATE ROLE MODAL ---------- */}
            {showUpdateRoleModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div ref={updateRoleModalRef} className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Update Role</h3>
                        <select
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 text-sm"
                            value={newRole}
                            onChange={(e) => setNewRole(e.target.value)}
                        >
                            {roleOptions.map((role) => (
                                <option key={role} value={role}>
                                    {role}
                                </option>
                            ))}
                        </select>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button
                                onClick={handleUpdateRole}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                Save
                            </button>
                            <button
                                onClick={() => setShowUpdateRoleModal(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
