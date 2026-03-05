import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useNotificationStore } from "../../store/notifications/notification.store";

interface Props {
    onClose: () => void;
}

export default function NotificationDropdown({ onClose }: Props) {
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

    return (
        <div
            ref={ref}
            className="absolute right-2 top-15 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 animate-slideDown z-50"
        >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <div>
                    <p className="text-lg font-semibold">Notifications</p>
                    {unread > 0 && (
                        <p className="text-sm text-gray-500">{unread} unread</p>
                    )}
                </div>
                <button onClick={onClose}>
                    <X className="w-5 h-5 text-gray-500" />
                </button>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto">
                {loading ? (
                    <p className="p-4 text-center text-gray-500">Loading...</p>
                ) : items.length === 0 ? (
                    <p className="p-4 text-center text-gray-500">
                        No notifications
                    </p>
                ) : (
                    items.slice(0, 5).map((n) => (
                        <div
                            key={n.id}
                            onClick={() => markSingleRead(n.id)}
                            className={`px-5 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${!n.read ? "bg-purple-50" : ""
                                }`}
                        >
                            <p className="text-sm font-medium">{n.title}</p>
                            <p className="text-xs text-gray-500">{n.message}</p>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            <div className="flex justify-between rounded-2xl items-center px-5 py-3 border-t border-gray-200 bg-gray-50">
                {unread > 0 && (
                    <button
                        onClick={markAllRead}
                        className="text-sm text-blue-600 font-medium"
                    >
                        Mark all read
                    </button>
                )}
                <button
                    onClick={fetchAll}
                    className="text-sm font-semibold text-blue-600"
                >
                    Refresh
                </button>
            </div>
        </div>
    );
}
