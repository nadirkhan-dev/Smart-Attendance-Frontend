import { useMemo, useState, type ChangeEvent } from "react";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import Button from "../../components/common/Button";
import { Dropdown } from "../../components/common/Dropdown";
import Modal from "../../components/common/Modal";
import type { Column } from "../../components/common/Table";
import PaginatedTable from "../../components/common/PaginatedTable";
import InviteEmployeeModal from "../../components/hr-dashboard/employees/InviteEmployeeModal";
import { HrDashboardShiftsSkeleton } from "../../components/hr-dashboard/skeletons/HrDashboardSkeletons";
import {
	useCreateHrShift,
	useDeleteHrShift,
	useHrShiftStats,
	useHrShifts,
	useUpdateHrShift,
} from "../../store/hr-dashboard/shifts/hr-shifts.hooks";
import type {
	HrShift,
	HrShiftStatus,
	HrShiftType,
} from "../../store/hr-dashboard/shifts/hr-shifts.type";

type ShiftType = HrShiftType;
type ShiftStatus = HrShiftStatus;
type Shift = HrShift;

type ShiftOverride = Partial<Pick<Shift, "branch" | "type">>;
type ShiftOverrides = Record<string, ShiftOverride>;

function applyShiftOverride(shift: Shift, override?: ShiftOverride): Shift {
	if (!override) return shift;
	return {
		...shift,
		branch: override.branch ?? shift.branch,
		type: override.type ?? shift.type,
	};
}

function formatShiftNameForDisplay(name: string): string {
	const trimmed = name.trim();
	if (!trimmed) return name;

	// Fix common typo seen in UI.
	return trimmed
		.replace(/\bmoring\b/gi, "Morning")
		.replace(/\bmornig\b/gi, "Morning");
}

const shiftColumns = ({
	onEdit,
	onDelete,
}: {
	onEdit: (shift: Shift) => void;
	onDelete: (shift: Shift) => void;
}): Column<Shift>[] => [
	{
		key: "name",
		header: "Shift Name",
		render: (shift) => (
			<div className="flex items-center gap-3">
				<div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center shrink-0 shadow-sm">
					<ClockIcon className="w-4 h-4 text-white" />
				</div>
				<span className="font-semibold text-gray-800 whitespace-nowrap">
					{formatShiftNameForDisplay(shift.name)}
				</span>
			</div>
		),
	},
	{
		key: "type",
		header: "Type",
		render: (shift) => (
			<span className="text-sm font-medium text-gray-700">{shift.type}</span>
		),
	},
	{
		key: "branch",
		header: "Branch",
		render: (shift) => (
			<div className="flex items-center gap-2 text-gray-500">
				<BuildingIcon className="w-4 h-4 text-gray-300 shrink-0" />
				<span className="whitespace-nowrap text-gray-700">{shift.branch}</span>
			</div>
		),
	},
	{
		key: "timeStart",
		header: "Time",
		render: (shift) => (
			<span className="font-mono text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg whitespace-nowrap">
				{shift.timeStart} - {shift.timeEnd}
			</span>
		),
	},
	{
		key: "duration",
		header: "Duration",
		render: (shift) => (
			<span className="text-gray-600 font-semibold">{shift.duration}</span>
		),
	},
	{
		key: "employees",
		header: "Employees",
		render: (shift) => (
			<div className="flex items-center gap-1.5 text-gray-700">
				<UsersIcon className="w-4 h-4 text-gray-300 shrink-0" />
				<span className="font-medium">{shift.employees}</span>
			</div>
		),
	},
	{
		key: "status",
		header: "Status",
		render: (shift) => (
			<span
				className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
					shift.status === "Active"
						? "bg-green-100 text-green-700"
						: "bg-gray-100 text-gray-600"
				}`}
			>
				{shift.status}
			</span>
		),
	},
	{
		key: "actions",
		header: "Actions",
		align: "right",
		render: (shift) => (
			<div className="flex items-center justify-end gap-1 opacity-60 hover:opacity-100 transition-opacity">
				{(
					[
						{
							icon: <EditIcon />,
							title: "Edit",
							onClick: () => onEdit(shift),
						},
						{
							icon: <TrashIcon />,
							title: "Delete",
							onClick: () => onDelete(shift),
						},
					] satisfies {
						icon: JSX.Element;
						title: string;
						onClick?: () => void;
					}[]
				).map((action) => (
					<button
						key={action.title}
						title={action.title}
						className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
						type="button"
						onClick={action.onClick}
					>
						{action.icon}
					</button>
				))}
			</div>
		),
	},
];

const FALLBACK_SHIFTS: Shift[] = [];

function SearchIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.8}
			className="w-4 h-4 text-gray-400"
		>
			<circle cx="11" cy="11" r="8" />
			<path d="M21 21l-4.35-4.35" />
		</svg>
	);
}

function EditIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.8}
			className="cursor-pointer w-4 h-4"
		>
			<path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
			<path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
		</svg>
	);
}

function ClockIcon({ className = "w-5 h-5" }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			className={className}
		>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3 3" />
		</svg>
	);
}

function UsersIcon({ className = "w-5 h-5" }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			className={className}
		>
			<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
			<circle cx="9" cy="7" r="4" />
			<path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
		</svg>
	);
}

function BuildingIcon({ className = "w-5 h-5" }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			className={className}
		>
			<rect x="2" y="7" width="20" height="15" rx="1" />
			<path d="M16 22V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v18" />
		</svg>
	);
}

function CreateShiftContent({
	onClose,
	onCreated,
}: {
	onClose: () => void;
	onCreated?: (created: Shift, override: ShiftOverride) => void;
}) {
	const createMutation = useCreateHrShift();
	const [form, setForm] = useState({
		name: "",
		startTime: "09:00",
		endTime: "17:00",
		breakDurationMinutes: 0,
		lateThresholdMinutes: 0,
		branch: "Main Office",
		shiftType: "Morning" as ShiftType,
	});

	const handleCreate = () => {
		if (!form.name.trim()) {
			toast.error("Shift name is required");
			return;
		}

		createMutation.mutate(
			{
				name: form.name,
				startTime: form.startTime,
				endTime: form.endTime,
				breakDurationMinutes: form.breakDurationMinutes,
				lateThresholdMinutes: form.lateThresholdMinutes,
			},
			{
				onSuccess: (created) => {
					toast.success("Shift created");
					onCreated?.(created as Shift, {
						branch: form.branch,
						type: form.shiftType,
					});
					onClose();
				},
				onError: (error) => {
					toast.error(
						(error as any)?.response?.data?.message ??
							(error as Error)?.message ??
							"Failed to create shift"
					);
				},
			}
		);
	};

	return (
		<div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
			<div className="px-7 pt-7 pb-5 border-b border-gray-100 flex items-center justify-between">
				<div>
					<h2 className="text-xl font-bold text-gray-900 tracking-tight">
						Create New Shift
					</h2>
					<p className="text-sm text-gray-400 mt-0.5">
						Fill in the details to create a shift
					</p>
				</div>
				<button
					onClick={onClose}
					className="w-9 h-9 flex items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors text-xl leading-none"
					type="button"
					aria-label="Close"
				>
					×
				</button>
			</div>

			<div className="px-7 py-6 grid grid-cols-2 gap-5">
				<div className="col-span-2">
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Shift Name
					</label>
					<input
						type="text"
						placeholder="e.g. Morning Shift C"
						value={form.name}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm((p) => ({ ...p, name: e.target.value }))
						}
						className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition placeholder-gray-300"
					/>
				</div>
				<div>
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Branch
					</label>
					<select
						value={form.branch}
						onChange={(e) => setForm((p) => ({ ...p, branch: e.target.value }))}
						className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black bg-white text-gray-700 transition"
					>
						<option>Main Office</option>
						<option>West Coast</option>
						<option>European HQ</option>
						<option>Asia Pacific</option>
					</select>
				</div>
				<div>
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Shift Type
					</label>
					<select
						value={form.shiftType}
						onChange={(e) =>
							setForm((p) => ({ ...p, shiftType: e.target.value as ShiftType }))
						}
						className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black bg-white text-gray-700 transition"
					>
						<option value="Morning">Morning</option>
						<option value="Evening">Evening</option>
						<option value="Night">Night</option>
						<option value="Flexible">Flexible</option>
					</select>
				</div>
				<div>
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Start Time
					</label>
					<input
						type="time"
						value={form.startTime}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm((p) => ({ ...p, startTime: e.target.value }))
						}
						className="cursor-pointer w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
					/>
				</div>
				<div>
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						End Time
					</label>
					<input
						type="time"
						value={form.endTime}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm((p) => ({ ...p, endTime: e.target.value }))
						}
						className="cursor-pointer w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
					/>
				</div>
				<div>
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Break (min)
					</label>
					<input
						type="number"
						min={0}
						value={form.breakDurationMinutes}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm((p) => ({
								...p,
								breakDurationMinutes: Number(e.target.value),
							}))
						}
						className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
					/>
				</div>
				<div>
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Late (min)
					</label>
					<input
						type="number"
						min={0}
						value={form.lateThresholdMinutes}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm((p) => ({
								...p,
								lateThresholdMinutes: Number(e.target.value),
							}))
						}
						className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black transition"
					/>
				</div>
				<div className="col-span-2">
					<label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
						Description (optional)
					</label>
					<textarea
						rows={2}
						placeholder="Add a short note about this shift..."
						className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none transition placeholder-gray-300"
					/>
				</div>
			</div>

			<div className="px-7 pb-7 flex gap-3">
				<Button
					variant="secondary"
					className="flex-1 py-2.5 rounded-xl"
					type="button"
					onClick={onClose}
				>
					Cancel
				</Button>
				<Button
					variant="dark"
					className="flex-1 py-2.5 rounded-xl"
					type="button"
					onClick={handleCreate}
					disabled={createMutation.isPending}
				>
					{createMutation.isPending ? "Creating..." : "Create Shift"}
				</Button>
			</div>
		</div>
	);
}

function TrashIcon() {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.8}
			className="cursor-pointer w-4 h-4"
		>
			<path d="M3 6h18" />
			<path d="M8 6V4h8v2" />
			<path d="M6 6l1 16h10l1-16" />
			<path d="M10 11v6" />
			<path d="M14 11v6" />
		</svg>
	);
}

function ShiftDetailContent({
	shiftName,
	location,
	shiftType,
	status,
	startTime,
	endTime,
	duration,
	employeesAssigned,
	breakDurationMinutes = 0,
	lateThresholdMinutes = 0,
	onClose,
	initialEditing = false,
	onUpdate,
}: {
	shiftName: string;
	location: string;
	shiftType: string;
	status: "Active" | "Inactive";
	startTime: string;
	endTime: string;
	duration: string;
	employeesAssigned: number;
	breakDurationMinutes?: number;
	lateThresholdMinutes?: number;
	onClose: () => void;
	initialEditing?: boolean;
	onUpdate?: (next: {
		shiftName: string;
		location: string;
		shiftType: ShiftType;
		status: ShiftStatus;
		startTime: string;
		endTime: string;
		duration: string;
		employeesAssigned: number;
		breakDurationMinutes: number;
		lateThresholdMinutes: number;
	}) => void | Promise<void>;
}) {
	const [isEditing, setIsEditing] = useState(initialEditing);
	const [isSaving, setIsSaving] = useState(false);
	const [draft, setDraft] = useState(() => ({
		shiftName,
		location,
		shiftType,
		status,
		startTime,
		endTime,
		duration,
		employeesAssigned,
		breakDurationMinutes,
		lateThresholdMinutes,
	}));

	const resetDraft = () =>
		setDraft({
			shiftName,
			location,
			shiftType,
			status,
			startTime,
			endTime,
			duration,
			employeesAssigned,
			breakDurationMinutes,
			lateThresholdMinutes,
		});

	const beginEdit = () => {
		resetDraft();
		setIsEditing(true);
	};

	const saveEdit = async () => {
		const next = {
			shiftName: draft.shiftName.trim() || shiftName,
			location,
			shiftType: draft.shiftType as ShiftType,
			status: draft.status as ShiftStatus,
			startTime: draft.startTime,
			endTime: draft.endTime,
			duration: draft.duration,
			employeesAssigned: Number(draft.employeesAssigned) || 0,
			breakDurationMinutes: Number(draft.breakDurationMinutes) || 0,
			lateThresholdMinutes: Number(draft.lateThresholdMinutes) || 0,
		};
		if (!onUpdate) {
			setIsEditing(false);
			return;
		}

		setIsSaving(true);
		try {
			await onUpdate(next);
			setIsEditing(false);
		} catch {
			// Keep editing mode if save fails.
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10">
			<div className="px-7 pt-7 pb-5 border-b border-slate-100 flex items-center justify-between">
				<div>
					<h2 className="text-xl font-bold text-slate-900 tracking-tight">
						Update Shift
					</h2>
					<p className="text-sm text-slate-400 mt-0.5">
						Review details or edit and save changes
					</p>
				</div>
				<button
					onClick={onClose}
					disabled={isSaving}
					className="cursor-pointer w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors text-xl leading-none disabled:opacity-60 disabled:cursor-not-allowed"
					type="button"
					aria-label="Close"
				>
					×
				</button>
			</div>

			<div className="px-7 py-6">
				<div className="mb-5">
					{isEditing ? (
						<>
							<label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
								Shift Name
							</label>
							<input
								value={draft.shiftName}
								onChange={(e: ChangeEvent<HTMLInputElement>) =>
									setDraft((p) => ({ ...p, shiftName: e.target.value }))
								}
								placeholder="Shift name"
								className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
							/>
							<p className="text-xs text-slate-400 font-medium mt-2">
								{location || "—"}
							</p>
						</>
					) : (
						<>
							<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
								Shift
							</p>
							<p className="text-slate-900 font-bold text-xl tracking-tight">
								{formatShiftNameForDisplay(shiftName)}
							</p>
							<p className="text-slate-400 text-sm mt-0.5 font-medium">
								{location || "—"}
							</p>
						</>
					)}
				</div>

				<div className="grid grid-cols-2 gap-x-8 gap-y-6">
					<div>
						<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
							Shift Type
						</p>
						{isEditing ? (
							<select
								value={draft.shiftType}
								onChange={(e: ChangeEvent<HTMLSelectElement>) =>
									setDraft((p) => ({
										...p,
										shiftType: e.target.value as ShiftType,
									}))
								}
								className="cursor-pointer w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
							>
								<option value="Morning">Morning</option>
								<option value="Evening">Evening</option>
								<option value="Night">Night</option>
								<option value="Flexible">Flexible</option>
							</select>
						) : (
							<div className="flex items-center gap-2">
								<span className="text-slate-700 font-semibold text-sm">
									{shiftType}
								</span>
							</div>
						)}
					</div>

					<div>
						<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
							Status
						</p>
						<div className="flex items-center gap-2">
							<span
								className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
									status === "Active"
										? "bg-green-100 text-green-700"
										: "bg-gray-100 text-gray-600"
								}`}
							>
								{status}
							</span>
						</div>
					</div>

					<div>
						<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
							Start Time
						</p>
						{isEditing ? (
							<input
								type="time"
								value={draft.startTime}
								onChange={(e: ChangeEvent<HTMLInputElement>) =>
									setDraft((p) => ({ ...p, startTime: e.target.value }))
								}
								className="cursor-pointer w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
							/>
						) : (
							<p className="text-slate-800 font-bold text-xl tabular-nums">
								{startTime}
							</p>
						)}
					</div>

					<div>
						<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
							End Time
						</p>
						{isEditing ? (
							<input
								type="time"
								value={draft.endTime}
								onChange={(e: ChangeEvent<HTMLInputElement>) =>
									setDraft((p) => ({ ...p, endTime: e.target.value }))
								}
								className="cursor-pointer w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
							/>
						) : (
							<p className="text-slate-800 font-bold text-xl tabular-nums">
								{endTime}
							</p>
						)}
					</div>

					<div>
						<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
							Duration
						</p>
						<div className="flex items-baseline gap-1">
							<p className="text-slate-800 font-bold text-xl">{duration}</p>
						</div>
					</div>

					<div>
						<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
							Employees
						</p>
						<div>
							<p className="text-slate-800 font-bold text-xl">
								{employeesAssigned}
							</p>
							<p className="text-slate-400 text-xs font-medium mt-0.5">
								assigned
							</p>
						</div>
					</div>

					{isEditing ? (
						<>
							<div>
								<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
									Break (min)
								</p>
								<input
									type="number"
									min={0}
									value={draft.breakDurationMinutes}
									onChange={(e: ChangeEvent<HTMLInputElement>) =>
										setDraft((p) => ({
											...p,
											breakDurationMinutes: Number(e.target.value),
										}))
									}
									className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
								/>
							</div>
							<div>
								<p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
									Late (min)
								</p>
								<input
									type="number"
									min={0}
									value={draft.lateThresholdMinutes}
									onChange={(e: ChangeEvent<HTMLInputElement>) =>
										setDraft((p) => ({
											...p,
											lateThresholdMinutes: Number(e.target.value),
										}))
									}
									className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
								/>
							</div>
						</>
					) : null}
				</div>
			</div>

			<div className="h-px bg-slate-100 mx-6" />

			<div className="px-6 py-4 flex justify-end gap-3">
				<button
					onClick={onClose}
					disabled={isSaving}
					className="cursor-pointer px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold shadow-sm hover:bg-slate-50 hover:border-slate-300 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-60 disabled:cursor-not-allowed"
					type="button"
				>
					Close
				</button>
				<button
					onClick={isEditing ? saveEdit : beginEdit}
					disabled={isSaving}
					className="cursor-pointer px-5 py-2.5 rounded-xl bg-black text-white text-sm font-semibold shadow-md hover:bg-gray-900 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-60 disabled:cursor-not-allowed"
					type="button"
				>
					{isEditing ? (isSaving ? "Saving..." : "Save Changes") : "Edit Shift"}
				</button>
			</div>
		</div>
	);
}

export default function ShiftManagementDashboard() {
	const updateMutation = useUpdateHrShift();
	const deleteMutation = useDeleteHrShift();
	const [search, setSearch] = useState("");
	const [showModal, setShowModal] = useState(false);
	const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
	const [shiftToDelete, setShiftToDelete] = useState<Shift | null>(null);
	const [deletedShiftIds, setDeletedShiftIds] = useState<Set<string>>(() => {
		if (typeof window === "undefined") return new Set();

		try {
			const raw = window.localStorage.getItem("hrDeletedShiftIds");
			const parsed = raw ? (JSON.parse(raw) as unknown) : [];
			return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
		} catch {
			return new Set();
		}
	});
	const [selectedShiftMode, setSelectedShiftMode] = useState<"view" | "edit">(
		"view"
	);
	const [typeFilter, setTypeFilter] = useState<string>("All Types");
	const [branchFilter, setBranchFilter] = useState<string>("All Branches");
	const [statusFilter, setStatusFilter] = useState<string>("Active");
	const [shiftOverrides, setShiftOverrides] = useState<ShiftOverrides>(() => {
		if (typeof window === "undefined") return {};
		try {
			const raw = window.localStorage.getItem("hrShiftOverrides");
			return raw ? (JSON.parse(raw) as ShiftOverrides) : {};
		} catch {
			return {};
		}
	});

	useEffect(() => {
		try {
			window.localStorage.setItem(
				"hrDeletedShiftIds",
				JSON.stringify(Array.from(deletedShiftIds))
			);
		} catch {
			// ignore
		}
	}, [deletedShiftIds]);

	useEffect(() => {
		try {
			window.localStorage.setItem(
				"hrShiftOverrides",
				JSON.stringify(shiftOverrides)
			);
		} catch {
			// ignore
		}
	}, [shiftOverrides]);

	const activeOnly = statusFilter === "Active" ? true : undefined;
	const { data: rawShifts = FALLBACK_SHIFTS, isLoading: shiftsLoading } =
		useHrShifts({ activeOnly });
	const { data: shiftStats } = useHrShiftStats();
	const showSkeleton = shiftsLoading && rawShifts.length === 0;

	const shifts = useMemo(
		() =>
			rawShifts.map((s) => applyShiftOverride(s, shiftOverrides[String(s.id)])),
		[rawShifts, shiftOverrides]
	);

	const branches = useMemo(
		() => Array.from(new Set(shifts.map((s) => s.branch))).filter(Boolean),
		[shifts]
	);

	const branchOptions = useMemo(
		() => ["All Branches", ...branches] as const,
		[branches]
	);

	const typeOptions = useMemo(
		() => ["All Types", "Morning", "Evening", "Night", "Flexible"] as const,
		[]
	);

	const statusOptions = useMemo(
		() => ["All Status", "Active", "Inactive"] as const,
		[]
	);

	const filtered = useMemo(() => {
		const normalizedSearch = search.trim().toLowerCase();
		return shifts.filter((shift) => {
			if (deletedShiftIds.has(String(shift.id))) return false;

			const matchSearch =
				normalizedSearch.length === 0 ||
				shift.name.toLowerCase().includes(normalizedSearch) ||
				shift.branch.toLowerCase().includes(normalizedSearch);
			const matchType = typeFilter === "All Types" || shift.type === typeFilter;
			const matchBranch =
				branchFilter === "All Branches" || shift.branch === branchFilter;
			const matchStatus =
				statusFilter === "All Status" || shift.status === statusFilter;
			return matchSearch && matchType && matchBranch && matchStatus;
		});
	}, [branchFilter, deletedShiftIds, search, shifts, statusFilter, typeFilter]);

	const isUnfilteredView =
		search.trim().length === 0 &&
		branchFilter === "All Branches" &&
		typeFilter === "All Types" &&
		statusFilter === "All Status";

	const viewStats = useMemo(() => {
		const totalShifts = filtered.length;
		const activeShifts = filtered.filter((s) => s.status === "Active").length;
		const totalEmployees = filtered.reduce(
			(sum, s) => sum + (Number(s.employees) || 0),
			0
		);
		const branchesCount = new Set(filtered.map((s) => s.branch).filter(Boolean))
			.size;

		return { totalShifts, activeShifts, totalEmployees, branchesCount };
	}, [filtered]);

	const totalEmployeesValue =
		shiftStats?.totalEmployees ??
		shifts.reduce((sum, s) => sum + (Number(s.employees) || 0), 0);

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		setSearch(event.target.value);
	};

	if (showSkeleton) return <HrDashboardShiftsSkeleton />;

	return (
		<div className="w-full mx-auto space-y-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div>
					<h2 className="text-lg sm:text-xl font-semibold text-gray-900">
						Shift Management
					</h2>
					<p className="text-sm text-gray-600">
						Manage shifts across all branches
					</p>
				</div>

				<Button
					variant="dark"
					onClick={() => setShowModal(true)}
					className="w-full sm:w-auto"
				>
					<span className="text-lg leading-none font-light">+</span>
					Create Shift
				</Button>
			</div>

			<div className="space-y-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
				<div className="flex gap-3 flex-wrap">
					<div className="flex-1 min-w-[200px] relative">
						<span className="absolute left-3.5 top-1/2 -translate-y-1/2">
							<SearchIcon />
						</span>
						<input
							type="text"
							placeholder="Search shifts by name or branch..."
							value={search}
							onChange={handleSearchChange}
							className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition placeholder-gray-300"
						/>
					</div>

					<Dropdown
						months={branchOptions}
						selectedMonth={branchFilter}
						setSelectedMonth={setBranchFilter}
						className="min-w-[150px] sm:w-48"
						buttonClassName="rounded-xl bg-white border border-gray-200 hover:bg-gray-50"
						displayLabel={(value) => value}
					/>

					<Dropdown
						months={typeOptions}
						selectedMonth={typeFilter}
						setSelectedMonth={setTypeFilter}
						className="min-w-[130px] sm:w-40"
						buttonClassName="rounded-xl bg-white border border-gray-200 hover:bg-gray-50"
						displayLabel={(value) => value}
					/>

					<Dropdown
						months={statusOptions}
						selectedMonth={statusFilter}
						setSelectedMonth={setStatusFilter}
						className="min-w-[130px] sm:w-40"
						buttonClassName="rounded-xl bg-white border border-gray-200 hover:bg-gray-50"
						displayLabel={(value) => value}
					/>
				</div>
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{[
					{
						label: "Total Shifts",
						value: isUnfilteredView
							? (shiftStats?.totalShifts ?? shifts.length)
							: viewStats.totalShifts,
						color: "bg-teal-500",
						icon: <ClockIcon className="w-5 h-5 text-white" />,
					},
					{
						label: "Active Shifts",
						value: isUnfilteredView
							? (shiftStats?.activeShifts ??
								shifts.filter((s) => s.status === "Active").length)
							: viewStats.activeShifts,
						color: "bg-teal-400",
						icon: <ClockIcon className="w-5 h-5 text-white" />,
					},
					{
						label: "Total Employees",
						value: totalEmployeesValue,
						color: "bg-blue-500",
						icon: <UsersIcon className="w-5 h-5 text-white" />,
					},
					{
						label: "Branches",
						value: isUnfilteredView ? branches.length : viewStats.branchesCount,
						color: "bg-violet-500",
						icon: <BuildingIcon className="w-5 h-5 text-white" />,
					},
				].map((stat) => (
					<div
						key={stat.label}
						className="bg-white rounded-2xl border border-gray-200 p-5 flex items-center gap-4 hover:shadow-lg transition-shadow duration-200"
					>
						<div
							className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center flex-shrink-0 shadow-sm`}
						>
							{stat.icon}
						</div>
						<div>
							<div className="text-2xl font-bold text-gray-900 leading-tight">
								{stat.value}
							</div>
							<div className="text-xs text-gray-400 font-medium mt-0.5">
								{stat.label}
							</div>
						</div>
					</div>
				))}
			</div>

			<PaginatedTable
				columns={shiftColumns({
					onEdit: (shift) => {
						setSelectedShift(shift);
						setSelectedShiftMode("edit");
					},
					onDelete: (shift) => {
						setShiftToDelete(shift);
					},
				})}
				data={filtered}
				rowKey="id"
				perPage={8}
				emptyMessage="No shifts match your search criteria."
				tableContainerClassName="w-full rounded-xl shadow bg-white border border-gray-200 overflow-hidden"
			/>

			<InviteEmployeeModal
				open={showModal}
				onClose={() => setShowModal(false)}
				ui={{
					overlay: "fixed inset-0 z-50 flex items-center justify-center p-4",
					overlayBg: "absolute inset-0 bg-black/40 backdrop-blur-sm",
					cardBase: "relative w-full max-w-lg",
					glow: "",
					cardWidthClass: "",
				}}
			>
				<CreateShiftContent
					onClose={() => setShowModal(false)}
					onCreated={(created, override) => {
						setShiftOverrides((previous) => ({
							...previous,
							[String(created.id)]: override,
						}));
					}}
				/>
			</InviteEmployeeModal>

			<InviteEmployeeModal
				open={selectedShift !== null}
				onClose={() => {
					setSelectedShift(null);
					setSelectedShiftMode("view");
				}}
				ui={{
					overlay: "fixed inset-0 z-50 flex items-center justify-center p-4",
					overlayBg: "absolute inset-0 bg-black/30 backdrop-blur-sm",
					cardBase: "relative w-full max-w-lg",
					glow: "",
					cardWidthClass: "",
				}}
			>
				{selectedShift ? (
					<ShiftDetailContent
						shiftName={selectedShift.name}
						location={selectedShift.branch}
						shiftType={selectedShift.type}
						status={selectedShift.status}
						startTime={selectedShift.timeStart}
						endTime={selectedShift.timeEnd}
						duration={selectedShift.duration}
						employeesAssigned={selectedShift.employees}
						onUpdate={async (next) => {
							try {
								const updated = await updateMutation.mutateAsync({
									id: selectedShift.id,
									input: {
										name: next.shiftName,
										startTime: next.startTime,
										endTime: next.endTime,
										breakDurationMinutes: next.breakDurationMinutes,
										lateThresholdMinutes: next.lateThresholdMinutes,
									},
								});

								toast.success("Shift updated");

								setSelectedShift((previous) =>
									previous
										? {
												...previous,
												...(updated as Shift),
												name: next.shiftName,
												branch: next.location,
												type: next.shiftType,
												timeStart: next.startTime,
												timeEnd: next.endTime,
											}
										: (updated as Shift)
								);

								setShiftOverrides((previous) => ({
									...previous,
									[String(selectedShift.id)]: {
										...previous[String(selectedShift.id)],
										type: next.shiftType,
										branch: next.location,
									},
								}));
							} catch (error) {
								toast.error(
									(error as any)?.response?.data?.message ??
										(error as Error)?.message ??
										"Failed to update shift"
								);
								throw error;
							}
						}}
						onClose={() => {
							setSelectedShift(null);
							setSelectedShiftMode("view");
						}}
						initialEditing={selectedShiftMode === "edit"}
					/>
				) : null}
			</InviteEmployeeModal>

			<Modal
				isOpen={shiftToDelete !== null}
				onClose={() => setShiftToDelete(null)}
				title="Delete Shift"
				icon={<Trash2 className="w-5 h-5 text-white" />}
				size="sm"
				footer={
					<div className="flex flex-col-reverse sm:flex-row justify-center gap-4">
						<Button
							type="button"
							variant="secondary"
							onClick={() => setShiftToDelete(null)}
							disabled={deleteMutation.isPending}
							className="w-full sm:w-28"
						>
							No
						</Button>
						<Button
							type="button"
							variant="dark"
							disabled={deleteMutation.isPending || !shiftToDelete}
							className="w-full sm:w-28"
							onClick={() => {
								if (!shiftToDelete) return;

								deleteMutation.mutate(shiftToDelete.id, {
									onSuccess: () => {
										toast.success("Shift deleted");
										setDeletedShiftIds((previous) => {
											const next = new Set(previous);
											next.add(String(shiftToDelete.id));
											return next;
										});
										setSelectedShift((previous) =>
											previous &&
											String(previous.id) === String(shiftToDelete.id)
												? null
												: previous
										);
										setShiftToDelete(null);
									},
									onError: (error) => {
										toast.error(
											(error as any)?.response?.data?.message ??
												(error as Error)?.message ??
												"Failed to delete shift"
										);
									},
								});
							}}
						>
							Yes
						</Button>
					</div>
				}
			>
				<p className="text-gray-600">
					Are you sure you want to delete{" "}
					<span className="font-medium text-gray-900">
						{shiftToDelete?.name
							? `"${formatShiftNameForDisplay(shiftToDelete.name)}" shift`
							: "this shift"}
					</span>
					?
				</p>
			</Modal>
		</div>
	);
}
