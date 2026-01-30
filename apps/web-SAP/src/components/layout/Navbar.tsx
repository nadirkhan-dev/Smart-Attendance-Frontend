import { Bell, Menu, Search, User } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import SearchBar from "../common/SearchBar";
import { useEffect, useState } from "react";
import { employeeData } from "../../components/hr-dashboard/data/employeeData";
import { mockDashboardData } from "../../components/hr-dashboard/data/dashboardData";
import { useAuthStore } from "../../store/auth/auth.store";
import { useSidebarStore } from "../../store/sidebar.store";
import { isHr } from "../../services/roles.utils";


const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};




export default function Navbar() {
  const { toggle, toggleExpand } = useSidebarStore()
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const user = useAuthStore((s) => s.user);
  const role = user?.role;
  const isHrRole = isHr(role);

  const currentPath = useRouterState({
    select: (s) => s.location.pathname,
  });

  const isDashboard = currentPath === "/hr-dashboard";

  const allSearchableData = [
    ...employeeData.map((e) => ({ ...e, type: "employee" as const })),
    ...mockDashboardData.lateArrivals.map((e) => ({ ...e, type: "late" as const })),
    ...mockDashboardData.recentCheckIns.map((e) => ({ ...e, type: "checkin" as const })),
  ];

  const [filteredResults, setFilteredResults] = useState(allSearchableData);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("global-search", { detail: filteredResults })
    );
  }, [filteredResults]);

  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-5">
      <div className="flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (window.innerWidth < 768) {
                toggle();
              } else {
                toggleExpand();
              }
            }}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* 🧑‍💼 HR TITLE */}
          {isHrRole && (
            <h1 className="text-lg font-semibold">
              {isDashboard ? "Dashboard" : ""}
            </h1>
          )}

          {/* 👤 EMPLOYEE GREETING */}
          {!isHrRole && (
            <div className="leading-tight">
              <p className="text-md min-[375]:text-sm font-medium text-gray-900">{getGreeting()}</p>

            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {isHrRole && isDashboard && (
            <>
              {/* Desktop */}
              <div className="hidden  lg:block w-80">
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
                <Search className="w-5 h-5  text-gray-600" />
              </button>
            </>
          )}

          <Bell className="w-5 h-5 text-gray-600" />
          <div className="flex justify-center items-center gap-3">
            <div className="bg-gray-100 p-1.5 text-gray-600 rounded-full">
              <User className=" w-5 h-5 text-gray-600" />
            </div>
            {user?.name}
          </div>

          {/* Name (HR only) */}
          {/* {isHrRole && (
            <span className="text-sm font-medium text-gray-700 hidden sm:block">
              {user?.name}
            </span>
          )} */}
        </div>
      </div>

      {/* Mobile search dropdown */}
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
