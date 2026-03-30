import { Link } from "@tanstack/react-router";
import {
	Home,
	Users,
	Calendar,
	FileText,
	Settings,
	History,
	Briefcase,
	User,
	LogOut,
	X,
	CalendarSync,
} from "lucide-react";
import { useState } from "react";
import { useLogoutMutation } from "../../store/auth/auth.hooks";
import { useAuthStore } from "../../store/auth/auth.store";
import { useSidebarStore } from "../../store/sidebar.store";
import InviteEmployeeModal from "../hr-dashboard/employees/InviteEmployeeModal";

const hrMenuItems = [
	{ to: "/hr-dashboard", icon: Home, label: "Dashboard" },
	{ to: "/hr-dashboard/employees", icon: Users, label: "Employees" },
	{ to: "/hr-dashboard/shifts", icon: CalendarSync, label: "Shifts" },
	{ to: "/hr-dashboard/attendance", icon: Calendar, label: "Attendance" },
	{ to: "/hr-dashboard/requests", icon: Briefcase, label: "Requests" },
	{ to: "/hr-dashboard/reports", icon: FileText, label: "Reports" },
	{ to: "/hr-dashboard/settings", icon: Settings, label: "Settings" },
];

const userMenuItems = [
	{ to: "/employee-dashboard", icon: Home, label: "Dashboard" },
	{ to: "/employee-dashboard/calendar", icon: Calendar, label: "Calendar" },
	{ to: "/employee-dashboard/history", icon: History, label: "History" },
	{
		to: "/employee-dashboard/wfh-requests",
		icon: Briefcase,
		label: "WFH Requests",
	},
	{ to: "/employee-dashboard/shifts", icon: CalendarSync, label: "Shift" },
	{ to: "/employee-dashboard/profile", icon: User, label: "Profile" },
];

function isEmployeeRole(role?: string) {
	const normalizedRole = (role ?? "").toUpperCase();
	return normalizedRole === "EMPLOYEE" || normalizedRole === "USER";
}

export default function Sidebar() {
	const { isOpen, close, toggle } = useSidebarStore();
	const role = useAuthStore((s) => s.user?.role);
	const logoutMutation = useLogoutMutation();
	const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

	const isEmployee = isEmployeeRole(role);

	const settingsItem = !isEmployee
		? hrMenuItems.find((item) => item.label === "Settings")
		: null;

	const filteredItems = !isEmployee
		? hrMenuItems.filter((item) => item.label !== "Settings")
		: userMenuItems;

	const railLabelClass = `
    ml-3 transition-all duration-200
    ${isOpen ? "inline" : "hidden"}
    md:hidden
    xl:inline
  `;

	const requestLogout = () => {
		// Close sidebar first so it doesn't stay visible behind the confirm modal (mobile/tablet).
		close();
		setShowLogoutConfirm(true);
	};
	const cancelLogout = () => {
		setShowLogoutConfirm(false);
		close();
	};
	const confirmLogout = () => {
		setShowLogoutConfirm(false);
		close();
		// Clear local session immediately (don’t rely on network).
		try {
			useAuthStore.getState().clearSession();
		} catch {
			// ignore
		}
		logoutMutation.mutate();
	};

	return (
		<>
			{/* Hide sidebar completely while showing logout confirm (full-screen logout modal). */}
			{!showLogoutConfirm ? (
				<>
					{/* Tablet overlay panel (md -> <xl). Rail stays visible underneath. */}
					<div
						className={`hidden md:block xl:hidden fixed inset-0 z-50 ${
							isOpen ? "pointer-events-auto" : "pointer-events-none"
						}`}
					>
						<div
							className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-200 ${
								isOpen ? "opacity-100" : "opacity-0"
							}`}
							onClick={close}
						/>

						<div
							className={`absolute left-0 inset-y-0 w-64 bg-slate-100/80 backdrop-blur-md border-r border-gray-100 transition-transform duration-300 ease-in-out ${
								isOpen ? "translate-x-0" : "-translate-x-full"
							}`}
							onClick={(event) => event.stopPropagation()}
						>
							<div className="flex flex-col h-full min-h-0">
								<div className="h-20 px-4 border-b border-gray-100 flex items-center">
									<div className="flex items-center justify-between gap-3">
										<div className="flex items-center gap-3">
											<div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
												<img
													alt="CheckPoint"
													className="h-8 w-8 p-1"
													src="/logo.svg"
												/>
											</div>
											<Link
												to="/"
												onClick={close}
												className="font-bold text-xl"
											>
												CheckPoint
											</Link>
										</div>

										<button
											type="button"
											aria-label="Close sidebar"
											className="bg-gray-100 inline-flex ml-5 mb-1 h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
											onClick={close}
										>
											<X className="w-5 h-5" />
										</button>
									</div>
								</div>

								<div className="flex-1 min-h-0 overflow-y-auto p-4">
									<nav className="space-y-1">
										{filteredItems.map((item) => (
											<Link
												key={item.to}
												to={item.to}
												onClick={close}
												className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium"
												activeProps={{ className: "bg-gray-900 text-white" }}
												inactiveProps={{
													className:
														"text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
												}}
												activeOptions={{ exact: true }}
											>
												<item.icon className="w-5 h-5" />
												<span className="ml-3">{item.label}</span>
											</Link>
										))}
									</nav>
								</div>

								<div className="mt-auto p-4 border-t border-gray-100 space-y-2">
									{settingsItem && (
										<Link
											to={settingsItem.to}
											onClick={close}
											className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
										>
											<settingsItem.icon className="w-5 h-5" />
											<span className="ml-3">{settingsItem.label}</span>
										</Link>
									)}

									<button
										type="button"
										onClick={requestLogout}
										className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-gray-200 hover:bg-red-500 hover:text-white cursor-pointer"
									>
										<LogOut className="w-5 h-5" />
										<span className="ml-3">Logout</span>
									</button>
								</div>
							</div>
						</div>
					</div>

					{/* Rail on tablet + full sidebar on desktop; off-canvas on mobile */}
					<aside
						className={`
          fixed inset-y-0 left-0 bg-slate-100/80 backdrop-blur-md border-r border-gray-100 z-40
          transition-transform duration-300 ease-in-out

          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          w-64

          md:sticky md:top-0 md:h-screen  md:translate-x-0 md:w-20
          xl:w-64 xl:h-screen
        `}
					>
						<div className="flex flex-col h-full min-h-0">
							<div className="h-20 px-4 border-b border-gray-100 flex items-center">
								<div className="flex items-center justify-between gap-3">
									<div className="flex items-center gap-3">
										<button
											type="button"
											aria-label="Toggle sidebar"
											onClick={() => {
												if (window.innerWidth < 1280) toggle();
											}}
											className="w-10 h-10 bg-primary rounded-full flex items-center justify-center"
										>
											<img
												alt="CheckPoint"
												className="h-8 w-8 p-1"
												src="/logo.svg"
											/>
										</button>

										<Link to="/" className={railLabelClass}>
											CheckPoint
										</Link>
									</div>

									{isOpen && (
										<button
											type="button"
											aria-label="Close sidebar"
											className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
											onClick={close}
										>
											<X className="w-5 h-5" />
										</button>
									)}
								</div>
							</div>

							<div className="flex-1 min-h-0 overflow-y-auto p-4">
								<nav className="space-y-1">
									{filteredItems.map((item) => (
										<Link
											key={item.to}
											to={item.to}
											onClick={close}
											className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium md:justify-center md:px-0 xl:justify-start xl:px-4"
											activeProps={{ className: "bg-gray-900 text-white" }}
											inactiveProps={{
												className:
													"text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
											}}
											activeOptions={{ exact: true }}
										>
											<item.icon className="w-5 h-5" />
											<span className={railLabelClass}>{item.label}</span>
										</Link>
									))}
								</nav>
							</div>

							<div className="mt-auto p-4 border-t border-gray-100 space-y-2">
								{settingsItem && (
									<Link
										to={settingsItem.to}
										onClick={close}
										className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 md:justify-center md:px-0 xl:justify-start xl:px-4"
									>
										<settingsItem.icon className="w-5 h-5" />
										<span className={railLabelClass}>{settingsItem.label}</span>
									</Link>
								)}

								<button
									type="button"
									onClick={requestLogout}
									className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-gray-200 hover:bg-red-500 hover:text-white cursor-pointer md:justify-center md:px-0 xl:justify-start xl:px-4"
								>
									<LogOut className="w-5 h-5" />
									<span className={railLabelClass}>Logout</span>
								</button>
							</div>
						</div>
					</aside>

					{/* Mobile backdrop */}
					{isOpen && (
						<div
							onClick={close}
							className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
						/>
					)}
				</>
			) : null}

			<InviteEmployeeModal
				variant="logout"
				open={showLogoutConfirm}
				onClose={cancelLogout}
				onConfirm={confirmLogout}
				isLoading={logoutMutation.isPending}
			/>
		</>
	);
}
