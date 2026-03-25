import {
	useEffect,
	useMemo,
	useState,
	type ChangeEvent,
	type FormEvent,
	type ReactNode,
} from "react";
import toast from "react-hot-toast";
import { X } from "lucide-react";
import Button from "../../common/Button";
import { useHrEmployeesStore } from "../../../store/hr-dashboard/hrEmployees.store";

type BaseProps = {
	open: boolean;
	onClose: () => void;
};

type InviteVariantProps = BaseProps & {
	variant?: "invite";
};

type LogoutVariantProps = BaseProps & {
	variant: "logout";
	onConfirm: () => void;
	isLoading?: boolean;
};

type Props = InviteVariantProps | LogoutVariantProps;

export default function InviteEmployeeModal(props: Props) {
	const { open, onClose } = props;

	useEffect(() => {
		if (!open) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};

		window.addEventListener("keydown", onKeyDown);

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			window.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [open, onClose]);

	const ui = useMemo(() => {
		const overlay =
			"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6";
		const overlayBg = "absolute inset-0 bg-slate-900/50 backdrop-blur-sm";
		const glow =
			"pointer-events-none absolute -inset-24 opacity-70 blur-3xl bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.22),transparent_55%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.18),transparent_55%)]";
		const cardBase =
			"relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_25px_60px_-20px_rgba(0,0,0,0.35)] animate-[fadeSlideDown_.25s_ease-out]";

		return { overlay, overlayBg, cardBase, glow };
	}, []);

	const handleOverlayClick = () => onClose();

	if (!open) return null;

	const isLogout = props.variant === "logout";
	const cardWidthClass = isLogout ? "max-w-xl" : "max-w-2xl";

	return (
		<div className={ui.overlay} role="dialog" aria-modal="true">
			<div className={ui.overlayBg} onClick={handleOverlayClick} />

			<div
				className={`${ui.cardBase} ${cardWidthClass}`}
				onClick={(event) => event.stopPropagation()}
			>
				<div className={ui.glow} />

				{isLogout ? (
					<LogoutConfirmContent
						onClose={onClose}
						onConfirm={props.onConfirm}
						isLoading={props.isLoading}
					/>
				) : (
					<InviteEmployeeContent onClose={onClose} />
				)}
			</div>
		</div>
	);
}

function Header({
	title,
	description,
	leading,
	onClose,
	closeDisabled = false,
}: {
	title: string;
	description: string;
	leading?: ReactNode;
	onClose: () => void;
	closeDisabled?: boolean;
}) {
	return (
		<div className="relative border-b border-slate-200 px-6 py-5">
			<div className="flex items-start justify-between gap-4">
				<div className="flex items-center gap-3">
					{leading ? (
						<div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 ring-1 ring-slate-200">
							{leading}
						</div>
					) : null}
					<div>
						<h2 className="text-xl font-semibold tracking-tight text-slate-900">
							{title}
						</h2>
						<p className="mt-1 text-sm text-slate-600">{description}</p>
					</div>
				</div>

				<button
					onClick={onClose}
					className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
					aria-label="Close"
					type="button"
					disabled={closeDisabled}
				>
					<X className="h-5 w-5" />
				</button>
			</div>
		</div>
	);
}

function LogoutConfirmContent({
	onClose,
	onConfirm,
	isLoading = false,
}: {
	onClose: () => void;
	onConfirm: () => void;
	isLoading?: boolean;
}) {
	return (
		<div className="relative ">
			<Header
				title="Logout"
				description="Are you sure you want to logout?"
				onClose={onClose}
				closeDisabled={isLoading}
			/>

			<div className="relative p-6">
				<div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
					<Button
						variant="secondary"
						type="button"
						onClick={onClose}
						disabled={isLoading}
						className="w-full sm:w-36"
					>
						Cancel
					</Button>

					<Button
						variant="dark"
						type="button"
						onClick={onConfirm}
						disabled={isLoading}
						className="w-full sm:w-44"
					>
						Logout
					</Button>
				</div>
			</div>
		</div>
	);
}

function InviteEmployeeContent({ onClose }: { onClose: () => void }) {
	const { inviteEmployee } = useHrEmployeesStore();

	const [form, setForm] = useState({
		name: "",
		email: "",
		department: "",
		role: "USER",
		contact: "",
	});

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		setForm((previous) => ({
			...previous,
			[event.target.name]: event.target.value,
		}));
	};

	const handleRoleChange = (event: ChangeEvent<HTMLSelectElement>) => {
		setForm((previous) => ({
			...previous,
			role: event.target.value,
		}));
	};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const promise = inviteEmployee(form);
		onClose();
		toast.promise(promise, {
			loading: "Sending invitation...",
			success: "Invitation sent",
			error: (error) =>
				(error as any)?.response?.data?.message ??
				(error as Error)?.message ??
				"Failed to send invitation",
		});
	};

	return (
		<div className="relative">
			<Header
				title="Invite Employee"
				description="Send an invitation email to onboard a new employee."
				onClose={onClose}
			/>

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
							className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
							onChange={handleRoleChange}
							value={form.role}
						>
							<option value="USER">Employee</option>
							<option value="HR">HR</option>
						</select>
					</div>
				</div>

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
	);
}

function Field({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div>
			<label className="text-sm font-medium text-slate-700">{label}</label>
			{children}
		</div>
	);
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return (
		<input
			{...props}
			className={`mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none ${props.className ?? ""}`}
		/>
	);
}
