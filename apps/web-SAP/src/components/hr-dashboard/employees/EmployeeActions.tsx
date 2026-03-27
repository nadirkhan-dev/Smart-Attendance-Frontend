import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { MoreVertical, Shield, Trash2, User } from "lucide-react";
import { useHrEmployeesStore } from "../../../store/hr-dashboard/hrEmployees.store";
import { useAuthStore } from "../../../store/auth/auth.store";
import type { Employee } from "../types/employeeTypes";
import Modal from "../../common/Modal";
import Button from "../../common/Button";
import Input from "../../common/Input";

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
	const menuRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const [menuPosition, setMenuPosition] = useState<{
		top: number;
		left: number;
		placement: "top" | "bottom";
	} | null>(null);

	const updateMenuPosition = useCallback(() => {
		const anchor = buttonRef.current;
		const menu = menuRef.current;
		if (!anchor || !menu) return;

		const rect = anchor.getBoundingClientRect();

		// Measure after render to support dynamic menu height.
		const menuRect = menu.getBoundingClientRect();
		const menuWidth = menuRect.width || 160;
		const menuHeight = menuRect.height || 140;
		const gap = 8;
		const viewportPadding = 8;

		const spaceBelow = window.innerHeight - rect.bottom;
		const placement: "top" | "bottom" =
			spaceBelow >= menuHeight + gap ? "bottom" : "top";

		const desiredTop =
			placement === "bottom" ? rect.bottom + gap : rect.top - menuHeight - gap;
		const desiredLeft = rect.right - menuWidth;

		const clampedTop = Math.max(
			viewportPadding,
			Math.min(desiredTop, window.innerHeight - menuHeight - viewportPadding)
		);
		const clampedLeft = Math.max(
			viewportPadding,
			Math.min(desiredLeft, window.innerWidth - menuWidth - viewportPadding)
		);

		setMenuPosition({ top: clampedTop, left: clampedLeft, placement });
	}, []);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Node;

			const clickedInsideTrigger =
				dropdownRef.current?.contains(target) ?? false;
			const clickedInsideMenu = menuRef.current?.contains(target) ?? false;

			if (!clickedInsideTrigger && !clickedInsideMenu) {
				setOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);
	useEffect(() => {
		if (!open) return;

		// Position after menu mounts.
		queueMicrotask(() => updateMenuPosition());

		const handleReposition = () => updateMenuPosition();
		window.addEventListener("resize", handleReposition);
		// Capture scrolls from any scroll container (table body, etc.).
		window.addEventListener("scroll", handleReposition, true);

		return () => {
			window.removeEventListener("resize", handleReposition);
			window.removeEventListener("scroll", handleReposition, true);
		};
	}, [open, updateMenuPosition]);

	const handleDelete = () => {
		void deleteUser(employee.id);
		setShowDeleteModal(false);
	};

	const handleUpdateName = () => {
		if (newName.trim()) {
			void updateUser(employee.id, { name: newName });
			setShowUpdateNameModal(false);
		}
	};

	const handleUpdateRole = () => {
		if (newRole.trim()) {
			void updateUserRole(employee.id, newRole);
			setShowUpdateRoleModal(false);
		}
	};

	return (
		<>
			{/* ---------- ACTION DROPDOWN ---------- */}
			<div className="relative w-full" ref={dropdownRef}>
				<button
					type="button"
					ref={buttonRef}
					onClick={(event) => {
						event.preventDefault();
						event.stopPropagation();
						setOpen((previous) => !previous);
					}}
					className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition-colors hover:bg-slate-100 active:bg-slate-200"
				>
					<MoreVertical className="w-4 h-4 text-gray-500" />
				</button>

				{open &&
					createPortal(
						<div
							ref={menuRef}
							onMouseDown={(event) => {
								event.preventDefault();
								event.stopPropagation();
							}}
							onClick={(event) => {
								event.preventDefault();
								event.stopPropagation();
							}}
							style={{
								position: "fixed",
								top: menuPosition?.top ?? -9999,
								left: menuPosition?.left ?? -9999,
							}}
							className=" w-40 bg-white border border-gray-300 rounded-lg shadow-lg z-[9999] overflow-hidden"
							role="menu"
							aria-label="Employee actions"
							data-placement={menuPosition?.placement}
						>
							<button
								className="cursor-pointer w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
								type="button"
								onClick={(event) => {
									event.preventDefault();
									event.stopPropagation();
									setNewName(employee.name);
									setShowUpdateNameModal(true);
									setOpen(false);
								}}
							>
								Update User
							</button>

							<button
								className="cursor-pointer w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
								type="button"
								onClick={(event) => {
									event.preventDefault();
									event.stopPropagation();
									const nextRole = roleOptions.includes(employee.role)
										? employee.role
										: (roleOptions[0] ?? "USER");
									setNewRole(nextRole);
									setShowUpdateRoleModal(true);
									setOpen(false);
								}}
							>
								Update Role
							</button>

							<button
								className="cursor-pointer w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 text-sm"
								type="button"
								onClick={(event) => {
									event.preventDefault();
									event.stopPropagation();
									setShowDeleteModal(true);
									setOpen(false);
								}}
							>
								Delete
							</button>
						</div>,
						document.body
					)}
			</div>

			{/* ---------- DELETE CONFIRMATION MODAL ---------- */}
			{showDeleteModal && (
				<Modal
					isOpen={showDeleteModal}
					onClose={() => setShowDeleteModal(false)}
					title="Delete Employee"
					icon={<Trash2 className="w-5 h-5 text-white" />}
					size="sm"
					footer={
						<div className="flex flex-col-reverse sm:flex-row justify-center gap-4">
							<Button
								type="button"
								variant="secondary"
								onClick={() => setShowDeleteModal(false)}
								className="w-full sm:w-28"
							>
								No
							</Button>
							<Button
								type="button"
								variant="dark"
								onClick={handleDelete}
								className="w-full sm:w-28"
							>
								Yes
							</Button>
						</div>
					}
				>
					<p className="text-gray-600">
						Are you sure you want to delete{" "}
						<span className="font-medium text-gray-900">{employee.name}</span>?
					</p>
				</Modal>
			)}

			{/* ---------- UPDATE NAME MODAL ---------- */}
			{showUpdateNameModal && (
				<Modal
					isOpen={showUpdateNameModal}
					onClose={() => setShowUpdateNameModal(false)}
					title="Update Employee Name"
					icon={<User className="w-5 h-5 text-white" />}
					size="sm"
					footer={
						<div className="flex flex-col-reverse sm:flex-row justify-center gap-4">
							<Button
								type="button"
								variant="secondary"
								onClick={() => setShowUpdateNameModal(false)}
							>
								Cancel
							</Button>
							<Button type="button" variant="dark" onClick={handleUpdateName}>
								Save
							</Button>
						</div>
					}
				>
					<Input
						value={newName}
						onChange={(event) => setNewName(event.target.value)}
					/>
				</Modal>
			)}

			{/* ---------- UPDATE ROLE MODAL ---------- */}
			{showUpdateRoleModal && (
				<Modal
					isOpen={showUpdateRoleModal}
					onClose={() => setShowUpdateRoleModal(false)}
					title="Update Role"
					icon={<Shield className="w-5 h-5 text-white" />}
					size="sm"
					footer={
						<div className="flex flex-col-reverse sm:flex-row justify-center gap-4">
							<Button
								type="button"
								variant="secondary"
								onClick={() => setShowUpdateRoleModal(false)}
							>
								Cancel
							</Button>
							<Button type="button" variant="dark" onClick={handleUpdateRole}>
								Save
							</Button>
						</div>
					}
				>
					<select
						className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
						value={newRole}
						onChange={(event) => setNewRole(event.target.value)}
					>
						{roleOptions.map((role) => (
							<option key={role} value={role}>
								{role}
							</option>
						))}
					</select>
				</Modal>
			)}
		</>
	);
}
