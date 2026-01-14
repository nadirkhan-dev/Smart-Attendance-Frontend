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
} from "lucide-react";
import { useAuthStore } from "../../store/auth/auth.store";

const hrMenuItems = [
  { to: "/hr-dashboard", icon: Home, label: "Dashboard" },
  { to: "/hr-dashboard/employees", icon: Users, label: "Employees" },
  { to: "/hr-dashboard/attendance", icon: Calendar, label: "Attendance" },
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
  // ✅ real role from auth store
  const role = useAuthStore((s) => s.user?.role);

  const isEmployee = isEmployeeRole(role);

  const settingsItem = !isEmployee
    ? hrMenuItems.find((item) => item.label === "Settings")
    : null;

  const filteredItems = !isEmployee
    ? hrMenuItems.filter((item) => item.label !== "Settings")
    : userMenuItems;

  return (
    <aside className="w-64 border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto bg-white flex flex-col">
      <div className="p-6 border-b border-gray-100">
        <Link
          to="/"
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-sm">
            <img alt="CheckPoint" className="h-6 w-6" src="/logo.svg" />
          </div>
          <span className="text-xl font-bold text-gray-900">CheckPoint</span>
        </Link>
      </div>

      <div className="flex-1 p-6">
        <nav className="space-y-1">
          {filteredItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium"
              activeProps={{
                className: "bg-gray-900 text-white hover:bg-gray-800",
              }}
              inactiveProps={{
                className: "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
              }}
              activeOptions={{ exact: true }}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {settingsItem && (
        <div className="p-6 border-t border-gray-100">
          <Link
            to={settingsItem.to}
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium"
            activeProps={{
              className: "bg-gray-900 text-white hover:bg-gray-800",
            }}
            inactiveProps={{
              className: "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
            }}
            activeOptions={{ exact: true }}
          >
            <settingsItem.icon className="w-5 h-5" />
            <span>{settingsItem.label}</span>
          </Link>
        </div>
      )}
    </aside>
  );
}
