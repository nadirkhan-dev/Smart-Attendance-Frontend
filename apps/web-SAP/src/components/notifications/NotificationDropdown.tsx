import { useEffect, useRef, useState } from "react";
import { X, Bell, CheckCheck, RefreshCw } from "lucide-react";
import { useNotificationStore } from "../../store/notifications/notification.store";

interface Props {
	onClose: () => void;
}

export default function NotificationDropdown({ onClose }: Props) {
	const ref = useRef<HTMLDivElement>(null);
	const [refreshing, setRefreshing] = useState(false);

	const { items, fetchAll, markAllRead, markSingleRead, loading } =
		useNotificationStore();

	useEffect(() => {
		fetchAll();
	}, [fetchAll]);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) {
				onClose();
			}
		};

		document.addEventListener("mousedown", handler);
		return () => document.removeEventListener("mousedown", handler);
	}, [onClose]);

	const handleRefresh = async () => {
		setRefreshing(true);
		await fetchAll();
		setTimeout(() => setRefreshing(false), 600);
	};

	const unread = items.filter((n) => !n.read).length;

	const timeAgo = (date?: string) => {
		if (!date) return "";

		const diff = Date.now() - new Date(date).getTime();
		const mins = Math.floor(diff / 60000);

		if (mins < 1) return "just now";
		if (mins < 60) return `${mins}m ago`;
		if (mins < 1440) return `${Math.floor(mins / 60)}h ago`;

		return `${Math.floor(mins / 1440)}d ago`;
	};

	return (
		<>
			{/* mobile backdrop */}
			<div
				className="fixed inset-0 bg-black/20 sm:hidden z-40"
				onClick={onClose}
			/>

			<div
				ref={ref}
				className="notification-dropdown fixed sm:absolute inset-x-3 sm:inset-auto sm:right-2 sm:top-14 sm:w-104 z-50 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-xl"
			>
				{/* header */}
				<div className="px-5 pt-5 pb-4 flex items-start justify-between">
					<div className="flex items-center gap-3">
						<div className="relative">
							<div className="w-9 h-9 rounded-xl flex items-center justify-center bg-violet-100 border border-violet-200">
								<Bell className="w-4 h-4 text-violet-600" />
							</div>

							{unread > 0 && (
								<span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center bg-violet-600 text-white">
									{unread > 9 ? "9+" : unread}
								</span>
							)}
						</div>

						<div>
							<h2 className="text-black font-semibold text-[15px]">
								Notifications
							</h2>

							<p className="text-[12px] text-gray-500 mt-0.5">
								{unread > 0 ? `${unread} unread` : "All caught up"}
							</p>
						</div>
					</div>

					<div className="flex items-center gap-1">
						<button
							onClick={handleRefresh}
							className="cursor-pointer w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100"
						>
							<RefreshCw
								className={`w-3.5 h-3.5 text-gray-500 ${
									refreshing ? "animate-spin" : ""
								}`}
							/>
						</button>

						<button
							onClick={onClose}
							className="cursor-pointer w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100"
						>
							<X className="w-3.5 h-3.5 text-gray-500 " />
						</button>
					</div>
				</div>

				<div className="h-px bg-gray-200 mx-5" />

				{/* list */}
				<div className="overflow-y-auto max-h-[360px]">
					{loading ? (
						<div className="py-10 flex flex-col items-center gap-3">
							<div className="flex gap-1.5">
								{[0, 1, 2].map((i) => (
									<div
										key={i}
										className="notification-dot"
										style={{ animationDelay: `${i * 0.2}s` }}
									/>
								))}
							</div>

							<p className="text-xs text-gray-400">Fetching notifications…</p>
						</div>
					) : items.length === 0 ? (
						<div className="py-12 flex flex-col items-center gap-2">
							<div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gray-100">
								<Bell className="w-5 h-5 text-gray-300" />
							</div>

							<p className="text-sm text-gray-500 font-medium">Nothing here</p>

							<p className="text-xs text-gray-400">You're all caught up</p>
						</div>
					) : (
						<div className="py-1">
							{items.slice(0, 5).map((n) => (
								<div
									key={n.id}
									onClick={() => markSingleRead(n.id)}
									className={`mx-2 my-1 rounded-xl px-4 py-3 cursor-pointer hover:bg-gray-100 transition ${
										!n.read ? "bg-violet-50" : ""
									}`}
								>
									<div className="flex items-start gap-3">
										<div className="mt-1 w-2 h-2 rounded-full bg-violet-500" />

										<div className="flex-1">
											<div className="flex justify-between">
												<p className="text-sm font-medium text-black">
													{n.title}
												</p>

												{"createdAt" in n && (
													<span className="text-[10px] text-gray-400">
														{timeAgo((n as any).createdAt)}
													</span>
												)}
											</div>

											<p className="text-xs text-gray-500 mt-1">{n.message}</p>
										</div>
									</div>
								</div>
							))}
						</div>
					)}
				</div>

				{/* footer */}
				{items.length > 0 && (
					<>
						<div className="h-px bg-gray-200 mx-5" />

						<div className="px-5 py-3.5 flex items-center justify-between">
							{unread > 0 ? (
								<button
									onClick={markAllRead}
									className="flex items-center gap-1.5 text-xs font-medium text-violet-600 hover:opacity-70"
								>
									<CheckCheck className="w-3.5 h-3.5" />
									Mark all as read
								</button>
							) : (
								<span className="text-xs text-gray-400">All read</span>
							)}

							{items.length > 5 && (
								<button className="text-xs font-medium text-gray-500 hover:opacity-70">
									View all {items.length}
								</button>
							)}
						</div>
					</>
				)}
			</div>
		</>
	);
}
