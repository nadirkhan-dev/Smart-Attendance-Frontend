import { Bell, Menu, Search, User } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import SearchBar from "../common/SearchBar";
import { useEffect, useMemo, useState } from "react";
import { useAuthStore } from "../../store/auth/auth.store";
import { useSidebarStore } from "../../store/sidebar.store";
import { isHr } from "../../services/roles.utils";
import { useHrEmployeesStore } from "../../store/hr-dashboard/hrEmployees.store";
import { useHrDashboard } from "../../store/hr-dashboard/hrDashboard.store";
import NotificationDropdown from "../notifications/NotificationDropdown";
import { useNotificationStore } from "../../store/notifications/notification.store";
import UserMenuDropdown from "./UserMenuDropdown";

const getGreeting = (date = new Date()) => {
	const hour = date.getHours();

	if (hour < 12) return "Hi, sleepyhead.";
	if (hour < 17) return "Hi, grinder.";
	return "Hi, night owl.";
};

export default function Navbar() {
	const { toggle } = useSidebarStore();
	const [showMobileSearch, setShowMobileSearch] = useState(false);
	const [showNotif, setShowNotif] = useState(false);
	const [showUserMenu, setShowUserMenu] = useState(false);
	const [now, setNow] = useState(() => new Date());

	const user = useAuthStore((s) => s.user);
	const role = user?.role;
	const isHrRole = isHr(role);

	const { employees } = useHrEmployeesStore();
	const { data: dashboard } = useHrDashboard("week", isHrRole);
	const currentPath = useRouterState({
		select: (s) => s.location.pathname,
	});

	const { items } = useNotificationStore();
	const hasUnread = items.some((n) => !n.read);

	const isDashboard = currentPath === "/hr-dashboard";

	const allSearchableData = useMemo(() => {
		return [
			...(employees ?? []).map((employee) => ({
				...employee,
				type: "employee" as const,
			})),
			...(dashboard?.lateArrivals ?? []).map((lateArrival) => ({
				...lateArrival,
				type: "late" as const,
			})),
			...(dashboard?.recentCheckIns ?? []).map((recentCheckIn) => ({
				...recentCheckIn,
				type: "checkin" as const,
			})),
		];
	}, [employees, dashboard]);

	const [filteredResults, setFilteredResults] = useState(allSearchableData);

	useEffect(() => {
		setFilteredResults(allSearchableData);
	}, [allSearchableData]);

	useEffect(() => {
		window.dispatchEvent(
			new CustomEvent("global-search", { detail: filteredResults })
		);
	}, [filteredResults]);

	useEffect(() => {
		const interval = window.setInterval(() => setNow(new Date()), 60_000);
		return () => window.clearInterval(interval);
	}, []);

	return (
		<header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 md:px-6">
			<div className="mx-auto w-full max-w-[1600px] h-20 flex items-center gap-4">
				<div className="flex items-center gap-3 min-w-0">
					<button
						onClick={() => {
							if (window.innerWidth < 1280) toggle();
						}}
						className="md:hidden p-2 rounded-lg hover:bg-gray-100"
					>
						<Menu className="w-6 h-6" />
					</button>

					{isHrRole && (
						<h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate whitespace-nowrap max-w-[10.5rem] sm:max-w-[15rem] md:max-w-[20rem] lg:max-w-none">
							{getGreeting(now)}
						</h1>
					)}

					{!isHrRole && (
						<p className="text-sm font-medium text-gray-900 truncate whitespace-nowrap max-w-[12rem] sm:max-w-[18rem] md:max-w-none">
							{getGreeting(now)}
						</p>
					)}
				</div>

				{/* CENTER */}
				<div className="flex-1 min-w-0 flex items-center justify-center">
					{isHrRole && isDashboard ? (
						<div className="hidden lg:block w-full max-w-[420px] xl:max-w-[520px]">
							<SearchBar
								data={allSearchableData}
								searchKeys={["name", "department", "type", "id"]}
								onFilter={setFilteredResults}
								placeholder="Search..."
							/>
						</div>
					) : null}
				</div>

				{/* RIGHT */}
				<div className="flex items-center gap-2 sm:gap-4 flex-nowrap">
					{isHrRole && isDashboard ? (
						<button
							onClick={() => setShowMobileSearch((s) => !s)}
							className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
							aria-label="Search"
						>
							<Search className="w-5 h-5 text-gray-600" />
						</button>
					) : null}

					<div className="relative">
						<button
							onClick={() => setShowNotif((p) => !p)}
							className="p-2 rounded-lg hover:bg-gray-100 relative cursor-pointer"
						>
							<Bell className="w-5 h-5 text-gray-600" />
							{hasUnread && (
								<span className="absolute top-0 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
							)}
						</button>

						{showNotif && (
							<NotificationDropdown onClose={() => setShowNotif(false)} />
						)}
					</div>

					<div className="relative">
						<button
							type="button"
							onClick={() => {
								setShowNotif(false);
								setShowUserMenu((p) => !p);
							}}
							aria-haspopup="menu"
							aria-expanded={showUserMenu}
							className="cursor-pointer flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
						>
							<div className="bg-gray-100 p-1.5 rounded-full">
								<User className="w-5 h-5 text-gray-600" />
							</div>
							<span className="hidden sm:inline text-sm font-medium max-w-40 truncate">
								{user?.name}
							</span>
						</button>

						{showUserMenu && (
							<UserMenuDropdown onClose={() => setShowUserMenu(false)} />
						)}
					</div>
				</div>
			</div>

			{showMobileSearch && isHrRole && isDashboard && (
				<div className="lg:hidden pb-4 mx-auto w-full max-w-[1600px]">
					<SearchBar
						data={allSearchableData}
						searchKeys={["name", "department", "type", "id"]}
						onFilter={setFilteredResults}
						placeholder="Search..."
					/>
				</div>
			)}
		</header>
	);
}
