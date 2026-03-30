import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useRouter } from "@tanstack/react-router";
import { useNotificationStore } from "../../store/notifications/notification.store";

interface Props {
	onClose: () => void;
}

export default function NotificationDropdown({ onClose }: Props) {
	const router = useRouter();
	const ref = useRef<HTMLDivElement>(null);
	const { items, fetchAll, markAllRead, markSingleRead, loading } =
		useNotificationStore();

	useEffect(() => {
		fetchAll();
	}, [fetchAll]);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) onClose();
		};
		document.addEventListener("mousedown", handler);
		return () => document.removeEventListener("mousedown", handler);
	}, [onClose]);

	const unread = items.filter((n) => !n.read).length;
	const getTargetPath = (title: string, type: string) => {
		const haystack = `${title} ${type}`.toLowerCase();
		if (haystack.includes("request")) return "/hr-dashboard/requests";
		if (haystack.includes("shift")) return "/hr-dashboard/requests";
		if (haystack.includes("wfh")) return "/hr-dashboard/requests";
		return null;
	};

	const handleNotificationClick = (id: string, title: string, type: string) => {
		void markSingleRead(id);
		onClose();
		const target = getTargetPath(title, type);
		if (target) void router.navigate({ to: target });
	};

	const handleReadAll = async () => {
		await markAllRead();
		await fetchAll();
	};

	return (
		<div
			ref={ref}
			className="fixed inset-x-2 top-20 sm:absolute sm:inset-x-auto sm:right-0 sm:top-14 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 animate-[fadeSlideDown_.25s_ease-out] z-50"
		>
			{/* Header */}
			<div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
				<div>
					<p className="text-lg font-semibold">Notifications</p>
					{unread > 0 && (
						<p className="text-sm text-gray-500">{unread} unread</p>
					)}
				</div>
				<button className="cursor-pointer" onClick={onClose}>
					<X className="w-5 h-5 text-gray-500" />
				</button>
			</div>

			{/* List */}
			<div className="max-h-[calc(100vh-12rem)] sm:max-h-80 overflow-y-auto">
				{loading ? (
					<p className="p-4 text-center text-gray-500">Loading...</p>
				) : items.length === 0 ? (
					<p className="p-4 text-center text-gray-500">No notifications</p>
				) : (
					items.slice(0, 5).map((n) => (
						<div
							key={n.id}
							onClick={() => handleNotificationClick(n.id, n.title, n.type)}
							className={`px-5 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
								!n.read ? "bg-purple-50" : ""
							}`}
						>
							<p className="text-sm font-medium">{n.title}</p>
							<p className="text-xs text-gray-500">{n.message}</p>
						</div>
					))
				)}
			</div>

			{/* Footer */}
			<div className="flex items-center justify-between rounded-2xl px-5 py-3 border-t border-gray-200 bg-gray-50 gap-3">
				<p className="text-sm text-gray-500">{unread} unread</p>

				<div className="flex items-center justify-end gap-3 flex-wrap">
					{unread > 0 && (
						<button
							onClick={handleReadAll}
							className="cursor-pointer text-sm font-medium text-blue-600"
							disabled={loading}
						>
							Read all
						</button>
					)}
					<button
						onClick={fetchAll}
						className="cursor-pointer text-sm font-semibold text-blue-600"
						disabled={loading}
					>
						{loading ? "Refreshing..." : "Refresh"}
					</button>
				</div>
			</div>
		</div>
	);
}
