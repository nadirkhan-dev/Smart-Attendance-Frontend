import { Bell } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import SearchBar from "../common/SearchBar";
import { useEffect, useState } from "react";
import { employeeData } from "../../components/hr-dashboard/data/employeeData";
import { mockDashboardData } from "../../components/hr-dashboard/data/dashboardData";
import { useAuthStore } from "../../store/auth/auth.store";

const pageTitleMap: Record<string, string> = {
  "/hr-dashboard": "Dashboard",
  "/hr-dashboard/employees": "Employees",
  "/hr-dashboard/attendance": "Attendance",
  "/hr-dashboard/reports": "Reports",
  "/hr-dashboard/settings": "Settings",
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const allSearchableData = [
  ...employeeData.map((emp) => ({ ...emp, type: "employee" as const })),
  ...mockDashboardData.lateArrivals.map((emp) => ({ ...emp, type: "late" as const })),
  ...mockDashboardData.recentCheckIns.map((emp) => ({ ...emp, type: "checkin" as const })),
];

export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const name = user?.name || " ";
  const role = user?.role;


  useEffect(() => {
    console.log("NAVBAR USER:", user);
  }, [user]);


  const currentPath = useRouterState({ select: (s) => s.location.pathname });
  const pageTitle = pageTitleMap[currentPath] || "Dashboard";
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const [filteredResults, setFilteredResults] = useState<unknown[]>(allSearchableData);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("global-search", {
        detail: filteredResults,
      })
    );
  }, [filteredResults]);

  const isDashboard = currentPath === "/hr-dashboard";

  const isHr =
    role === "HR_ADMIN" ||
    role === "BRANCH_HR" ||
    role === "SUPER_ADMIN" ||
    role === "MANAGER";

  // ✅ HR NAVBAR (same UI)
  if (isHr) {
    return (
      <header className="bg-white border-b border-gray-200 px-10 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-medium text-gray-900">{pageTitle}</h1>

          <div className="flex items-center gap-6">
            {isDashboard && (
              <SearchBar
                data={allSearchableData}
                searchKeys={["name", "department", "type", "id"]}
                placeholder="Search employees, late arrivals, check-ins..."
                onFilter={setFilteredResults}
                className="w-80"
              />
            )}

            <button className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">{name}</span>
            </div>
          </div>
        </div>
      </header>
    );
  }

  // ✅ EMPLOYEE NAVBAR (same UI)
  const greeting = getGreeting();
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-medium text-gray-900">{greeting},</p>
          <p className="text-lg font-medium text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">{today}</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-6 h-6 text-gray-600" />
          </button>
          <span className="text-md font-medium text-gray-700">{name}</span>
        </div>
      </div>
    </header>
  );
}
