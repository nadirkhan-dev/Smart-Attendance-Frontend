import { Link } from "@tanstack/react-router";
import { LogOut, User, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../../store/auth/auth.store";
import { useLogoutMutation } from "../../store/auth/auth.hooks";
import { isHr } from "../../services/roles.utils";
import InviteEmployeeModal from "../hr-dashboard/employees/InviteEmployeeModal";

type Props = {
	onClose: () => void;
};

type MenuLink = {
	to: string;
	label: string;
	icon: LucideIcon;
	hash?: string;
};

export default function UserMenuDropdown({ onClose }: Props) {
	const ref = useRef<HTMLDivElement>(null);
	const logoutMutation = useLogoutMutation();
	const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
	const user = useAuthStore((s) => s.user);
	const role = user?.role;
	const isHrRole = isHr(role);

	const avatarSrc =
		(user as any)?.avatarUrl ??
		(user as any)?.avatar ??
		(user as any)?.photoUrl ??
		(user as any)?.photo ??
		(user as any)?.imageUrl ??
		(user as any)?.image ??
		(user as any)?.profileImage ??
		null;

	const initials = (() => {
		const base = (user?.name ?? user?.email ?? "").trim();
		if (!base) return "U";
		const parts = base.split(/\s+/).filter(Boolean);
		const letters =
			parts.length >= 2
				? `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`
				: `${parts[0]![0] ?? ""}`;
		return letters.toUpperCase() || "U";
	})();

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				onClose();
			}
		};

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};

		document.addEventListener("mousedown", handler);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", handler);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [onClose]);

	const headerLabel = user?.name ?? "Account";
	const subLabel = user?.email ?? (role ? String(role) : "");

	const menuLinks: MenuLink[] = isHrRole
		? [
				{
					to: "/hr-dashboard/settings",
					label: "Manage Profile",
					icon: User,
					hash: "profile",
				},
			]
		: [
				{
					to: "/employee-dashboard/profile",
					label: "Manage Profile",
					icon: User,
				},
			];

	return (
		<>
			{!showLogoutConfirm ? (
				<>
					{/* mobile backdrop */}
					<div
						className="fixed inset-0 bg-black/20 sm:hidden z-40"
						onClick={onClose}
					/>

					<div
						ref={ref}
						className="fixed sm:absolute right-3 sm:right-0 top-16 sm:top-12 z-50 w-[min(92vw,320px)] rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-xl"
						role="menu"
						aria-label="User menu"
					>
						<div className="px-5 pt-4 pb-3 flex items-center gap-3">
							<div className="h-10 w-10 rounded-full bg-gray-100 ring-1 ring-black/5 overflow-hidden shrink-0 flex items-center justify-center">
								{avatarSrc ? (
									<img
										src={String(avatarSrc)}
										alt={headerLabel}
										className="h-full w-full object-cover"
										referrerPolicy="no-referrer"
									/>
								) : (
									<span className="text-xs font-semibold text-gray-700">
										{initials}
									</span>
								)}
							</div>

							<div className="min-w-0">
								<p className="text-sm font-semibold text-gray-900 truncate">
									{headerLabel}
								</p>
								{subLabel ? (
									<p className="mt-0.5 text-xs text-gray-500 truncate">
										{subLabel}
									</p>
								) : null}
							</div>
						</div>

						<div className="h-px bg-gray-200 mx-5" />

						<div className="p-2">
							{menuLinks.map((item) => (
								<Link
									key={`${item.to}-${item.hash ?? ""}`}
									to={item.to}
									hash={item.hash}
									onClick={onClose}
									className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
								>
									<item.icon className="w-4 h-4 text-gray-500" />
									{item.label}
								</Link>
							))}

							<button
								type="button"
								onClick={() => setShowLogoutConfirm(true)}
								className="cursor-pointer w-full flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-60"
								disabled={logoutMutation.isPending}
							>
								<LogOut className="w-4 h-4" />
								Logout
							</button>
						</div>
					</div>
				</>
			) : null}

			<InviteEmployeeModal
				variant="logout"
				open={showLogoutConfirm}
				onClose={() => {
					setShowLogoutConfirm(false);
					onClose();
				}}
				onConfirm={() => {
					setShowLogoutConfirm(false);
					// Clear local session immediately (don’t rely on network).
					try {
						useAuthStore.getState().clearSession();
					} catch {
						// ignore
					}
					logoutMutation.mutate();
					onClose();
				}}
				isLoading={logoutMutation.isPending}
			/>
		</>
	);
}
