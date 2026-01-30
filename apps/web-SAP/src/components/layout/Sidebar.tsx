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
} from "lucide-react";
import { useAuthStore } from "../../store/auth/auth.store";
import { useLogoutMutation } from "../../store/auth/auth.hooks";
import { useSidebarStore } from "../../store/sidebar.store";

const hrMenuItems = [
  { to: "/hr-dashboard", icon: Home, label: "Dashboard" },
  { to: "/hr-dashboard/employees", icon: Users, label: "Employees" },
  { to: "/hr-dashboard/attendance", icon: Calendar, label: "Attendance" },
  { to: "/hr-dashboard/requests", icon: Briefcase, label: "Requests" },
  { to: "/hr-dashboard/reports", icon: FileText, label: "Reports" },
  { to: "/hr-dashboard/settings", icon: Settings, label: "Settings" },
];

const userMenuItems = [
  { to: "/employee-dashboard", icon: Home, label: "Dashboard" },
  { to: "/employee-dashboard/calendar", icon: Calendar, label: "Calendar" },
  { to: "/employee-dashboard/history", icon: History, label: "History" },
  { to: "/employee-dashboard/wfh-requests", icon: Briefcase, label: "WFH Requests" },
  { to: "/employee-dashboard/profile", icon: User, label: "Profile" },
];

function isEmployeeRole(role?: string) {
  const r = (role ?? "").toUpperCase();
  return r === "EMPLOYEE" || r === "USER";
}

export default function Sidebar() {
  const { isOpen, isExpanded, close, toggleExpand } = useSidebarStore();
  const role = useAuthStore((s) => s.user?.role);
  const logoutMutation = useLogoutMutation();

  const isEmployee = isEmployeeRole(role);

  const settingsItem = !isEmployee
    ? hrMenuItems.find((item) => item.label === "Settings")
    : null;

  const filteredItems = !isEmployee
    ? hrMenuItems.filter((item) => item.label !== "Settings")
    : userMenuItems;

  return (
    <>
      <aside
        className={`
    fixed top-0 left-0 h-screen bg-white border-r border-gray-100 z-40
    transition-all duration-300 ease-in-out

    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    w-64

    md:translate-x-0
    md:w-[80px]

    ${isExpanded ? "md:w-64" : ""}

    lg:w-64
  `}
      >



        <div
          onClick={() => {
            if (window.innerWidth >= 768 && window.innerWidth < 1024) {
              toggleExpand();
            }
          }}
          className="p-4 border-b border-gray-100 cursor-pointer"
        >
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <img alt="CheckPoint" className="h-8 w-8 p-1" src="/logo.svg" />
            </div>
            <span
              className={`
    transition-all duration-200
    ${isOpen ? "inline ml-3" : "hidden"}
    md:${isExpanded ? "inline ml-3" : "hidden"}
    lg:inline
  `}
            >
              CheckPoint
            </span>
          </Link>
        </div>

        <div className="flex-1 p-4">
          <nav className="space-y-1">
            {filteredItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={close}
                className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium"
                activeProps={{
                  className: "bg-gray-900 text-white",
                }}
                inactiveProps={{
                  className: "text-gray-600 hover:bg-gray80 hover:text-gray-900",
                }}
                activeOptions={{ exact: true }}
              >
                <item.icon className="w-5 h-5" />
                <span
                  className={`
    transition-all duration-200
    ${isOpen ? "inline ml-3" : "hidden"}
    md:${isExpanded ? "inline ml-3" : "hidden"}
    lg:inline
  `}
                >
                  {item.label}
                </span>              </Link>
            ))}
          </nav>
        </div>

        {settingsItem && (
          <div className="p-4 absolute bottom-15 mx-auto border-t border-gray-100">
            <Link
              to={settingsItem.to}
              onClick={close}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium"
            >
              <settingsItem.icon className="w-5 h-5" />
              <span
                className={`
    transition-all duration-200
    ${isOpen ? "inline ml-3" : "hidden"}
    md:${isExpanded ? "inline ml-3" : "hidden"}
    lg:inline
  `}
              >{settingsItem.label}</span>
            </Link>
          </div>
        )}

        <div className="px-4 absolute bottom-5 mx-auto w-full mt-2">
          <button
            onClick={() => logoutMutation.mutate()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-gray-200 hover:bg-red-500 hover:text-white"
          >
            <LogOut className="w-5 h-5" />
            <span
              className={`
    transition-all duration-200
    ${isOpen ? "inline ml-3" : "hidden"}
    md:${isExpanded ? "inline ml-3" : "hidden"}
    lg:inline
  `}
            >Logout</span>
          </button>
        </div>
      </aside>

      {isExpanded && (
        <div
          onClick={toggleExpand}
          className="fixed inset-0 bg-black/30 z-30  md:block lg:hidden"
        />
      )}

      {isOpen && (
        <div
          onClick={close}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}
    </>
  );
}
