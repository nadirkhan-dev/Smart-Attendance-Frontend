import { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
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

	// Keep mounted long enough to play exit animation
	const [mounted, setMounted] = useState(false);
	const closeTimeoutRef = useRef<number | null>(null);

	useEffect(() => {
		if (open) {
			if (closeTimeoutRef.current !== null) {
				window.clearTimeout(closeTimeoutRef.current);
				closeTimeoutRef.current = null;
			}
			setMounted(true);
			return;
		}

		if (!mounted) return;

		// Fallback unmount in case transitionend doesn't fire
		closeTimeoutRef.current = window.setTimeout(() => {
			setMounted(false);
			closeTimeoutRef.current = null;
		}, 220);

		return () => {
			if (closeTimeoutRef.current !== null) {
				window.clearTimeout(closeTimeoutRef.current);
				closeTimeoutRef.current = null;
			}
		};
	}, [open, mounted]);

	useEffect(() => {
		if (!open) return;

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose?.();
		};

		window.addEventListener("keydown", onKeyDown);

		// lock scroll while modal open
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			window.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = prevOverflow;
		};
	}, [open, onClose]);

	const ui = useMemo(() => {
		const overlay =
			"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6";
		const overlayBg =
			"absolute inset-0 bg-slate-900/50 backdrop-blur-[6px] transition-opacity duration-200";
		const cardBase =
			"relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_25px_60px_-20px_rgba(0,0,0,0.35)] transition-all duration-200 will-change-[transform,opacity]";
		const glow =
			"pointer-events-none absolute -inset-24 opacity-70 blur-3xl bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.18),transparent_55%)]";

		return { overlay, overlayBg, cardBase, glow };
	}, []);

	const handleChange = (e: any) => {
		setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
	};

	const handleSubmit = async (e: any) => {
		e.preventDefault();
		const promise = inviteEmployee(form);
		onClose?.();
		toast.promise(promise, {
			loading: "Sending invitation...",
			success: "Invitation sent",
			error: (error) =>
				(error as any)?.response?.data?.message ??
				(error as Error)?.message ??
				"Failed to send invitation",
		});
	};

	const handleOverlayClick = () => onClose?.();

	if (!mounted) return null;

	const overlayState = open
		? "opacity-100 pointer-events-auto"
		: "opacity-0 pointer-events-none";
	const cardState = open
		? "opacity-100 translate-y-0 scale-100"
		: "opacity-0 translate-y-3 scale-[0.98]";
	const wrapperState = open ? "pointer-events-auto" : "pointer-events-none";

	return (
		<div
			className={`${ui.overlay} ${wrapperState}`}
			role="dialog"
			aria-modal="true"
		>
			<div
				className={`${ui.overlayBg} ${overlayState}`}
				onClick={handleOverlayClick}
			/>

			<div
				className={`${ui.cardBase} ${cardState}`}
				onClick={(e) => e.stopPropagation()}
			>
				<div className={ui.glow} />

				{/* Header */}
				<div className="relative border-b border-slate-200 px-6 py-5">
					<div className="flex items-start justify-between gap-4">
						<div>
							<h2 className="text-xl font-semibold tracking-tight text-slate-900">
								Invite Employee
							</h2>
							<p className="mt-1 text-sm text-slate-600">
								Send an invitation email to onboard a new employee.
							</p>
						</div>

						<button
							onClick={onClose}
							className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
							aria-label="Close"
							type="button"
						>
							✕
						</button>
					</div>
				</div>

				{/* Body */}
				<form onSubmit={handleSubmit} className="relative p-6 space-y-5">
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<Field label="Employee Name">
							<Input
								name="name"
								placeholder="Ali Khan"
								onChange={handleChange}
								required
							/>
						</Field>

						<Field label="Email Address">
							<Input
								name="email"
								type="email"
								placeholder="ali@company.com"
								onChange={handleChange}
								required
							/>
						</Field>

						<Field label="Department">
							<Input
								name="department"
								placeholder="Engineering"
								onChange={handleChange}
							/>
						</Field>

						<Field label="Contact Number">
							<Input
								name="contact"
								placeholder="03001234567"
								onChange={handleChange}
							/>
						</Field>

						<div className="sm:col-span-2">
							<label className="text-sm font-medium text-slate-700">Role</label>
							<select
								name="role"
								className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
								onChange={handleChange}
								defaultValue="USER"
							>
								<option value="USER">Employee</option>
								<option value="HR">HR</option>
							</select>
						</div>
					</div>

					{/* Footer */}
					<div className="flex flex-col-reverse gap-3 pt-5 border-t border-slate-200 sm:flex-row sm:justify-end">
						<Button variant="secondary" type="button" onClick={onClose}>
							Cancel
						</Button>

						<Button variant="dark" type="submit">
							Send Invitation
						</Button>
					</div>
				</form>
			</div>
		</div>
	);
}

function Field({ label, children }: any) {
	return (
		<div>
			<label className="text-sm font-medium text-slate-700">{label}</label>
			{children}
		</div>
	);
}

function Input(props: any) {
	return (
		<input
			{...props}
			className={`mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition
                  placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none ${props.className ?? ""}`}
		/>
	);
}
