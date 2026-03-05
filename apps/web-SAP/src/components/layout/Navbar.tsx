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

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function Navbar() {
  const { toggle, toggleExpand } = useSidebarStore();
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showNotif, setShowNotif] = useState(false);


  const user = useAuthStore((s) => s.user);
  const role = user?.role;
  const isHrRole = isHr(role);

  const { employees } = useHrEmployeesStore();
  const { data: dashboard } = isHrRole ? useHrDashboard("week") : { data: null };
  const currentPath = useRouterState({
    select: (s) => s.location.pathname,
  });

  const { items } = useNotificationStore();
  const hasUnread = items.some((n) => !n.read);


  const isDashboard = currentPath === "/hr-dashboard";

  const allSearchableData = useMemo(() => {
    return [
      ...(employees ?? []).map((e) => ({ ...e, type: "employee" as const })),
      ...(dashboard?.lateArrivals ?? []).map((e) => ({ ...e, type: "late" as const })),
      ...(dashboard?.recentCheckIns ?? []).map((e) => ({ ...e, type: "checkin" as const })),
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

  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (window.innerWidth < 768) toggle();
              else toggleExpand();
            }}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>

          {isHrRole && (
            <h1 className="text-lg font-semibold">
              {isDashboard ? "Dashboard" : ""}
            </h1>
          )}

          {!isHrRole && (
            <div>
              <p className="text-sm font-medium text-gray-900">
                {getGreeting()}
              </p>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          {isHrRole && isDashboard && (
            <>
              <div className="hidden lg:block w-80">
                <SearchBar
                  data={allSearchableData}
                  searchKeys={["name", "department", "type", "id"]}
                  onFilter={setFilteredResults}
                  placeholder="Search..."
                />
              </div>

              <button
                onClick={() => setShowMobileSearch((s) => !s)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Search className="w-5 h-5 text-gray-600" />
              </button>
            </>
          )}

          <div className="relative">
            <button
              onClick={() => setShowNotif((p) => !p)}
              className="p-2 rounded-lg hover:bg-gray-100 relative"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {hasUnread && (
                <span className="absolute top-0 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
              )}
            </button>

            {showNotif && (
              <NotificationDropdown
                onClose={() => setShowNotif(false)}
              />
            )}
          </div>


          <div className="flex items-center gap-3">
            <div className="bg-gray-100 p-1.5 rounded-full">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <span className="text-sm font-medium">{user?.name}</span>
          </div>
        </div>
      </div>

      {showMobileSearch && isHrRole && isDashboard && (
        <div className="lg:hidden mt-3">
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
