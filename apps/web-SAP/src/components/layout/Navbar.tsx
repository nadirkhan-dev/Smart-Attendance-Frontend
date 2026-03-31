import { Bell, Menu, User } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuthStore } from "../../store/auth/auth.store";
import { useSidebarStore } from "../../store/sidebar.store";
import { isHr } from "../../services/roles.utils";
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
	const [showNotif, setShowNotif] = useState(false);
	const [showUserMenu, setShowUserMenu] = useState(false);
	const [now, setNow] = useState(() => new Date());

	const user = useAuthStore((s) => s.user);
	const role = user?.role;
	const isHrRole = isHr(role);

	const { items } = useNotificationStore();
	const hasUnread = items.some((n) => !n.read);

	useEffect(() => {
		const interval = window.setInterval(() => setNow(new Date()), 60_000);
		return () => window.clearInterval(interval);
	}, []);

	return (
		<header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 md:px-6">
			<div className="mx-auto w-full  h-20 flex items-center gap-4">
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
						<h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate whitespace-nowrap max-w-42 sm:max-w-60 md:max-w-[20rem] lg:max-w-none">
							{getGreeting(now)}
						</h1>
					)}

					{!isHrRole && (
						<p className="text-base sm:text-lg font-semibold text-gray-900 truncate whitespace-nowrap max-w-42 sm:max-w-60 md:max-w-[20rem] lg:max-w-none">
							{getGreeting(now)}
						</p>
					)}
				</div>

				{/* CENTER */}
				<div className="flex-1 min-w-0 flex items-center justify-center" />

				{/* RIGHT */}
				<div className="flex items-center gap-2 sm:gap-4 flex-nowrap">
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
		</header>
	);
}
