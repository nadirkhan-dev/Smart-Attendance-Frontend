import { Link } from '@tanstack/react-router';
import {
  Home,
  Users,
  Calendar,
  FileText,
  Settings,
  History,
  Briefcase,
  User,
} from 'lucide-react';

const mockUser = {
  name: 'Sarah Chen',
  role: 'hr' as 'hr' | 'user',
};

const hrMenuItems = [
  { to: '/hr-dashboard', icon: Home, label: 'Dashboard' },
  { to: '/hr-dashboard/employees', icon: Users, label: 'Employees' },
  { to: '/hr-dashboard/attendance', icon: Calendar, label: 'Attendance' },
  { to: '/hr-dashboard/reports', icon: FileText, label: 'Reports' },
  { to: '/hr-dashboard/settings', icon: Settings, label: 'Settings' },
];

const userMenuItems = [
  { to: '/employee-dashboard', icon: Home, label: 'Dashboard' },
  { to: '/employee-dashboard/calendar', icon: Calendar, label: 'Calendar' },
  { to: '/employee-dashboard/history', icon: History, label: 'History' },
  { to: '/employee-dashboard/wfh-requests', icon: Briefcase, label: 'WFH Requests' },
  { to: '/employee-dashboard/profile', icon: User, label: 'Profile' },
];

export default function Sidebar() {
  const { role } = mockUser;
  const settingsItem =
    role === 'hr'
      ? hrMenuItems.find((item) => item.label === 'Settings')
      : null;

  const filteredItems =
    role === 'hr'
      ? hrMenuItems.filter((item) => item.label !== 'Settings')
      : userMenuItems;

  return (
    <aside className="w-64 border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto bg-white flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <img alt="CheckPoint" className="h-5 w-5" src="/logo.svg" />
          </div>
          <span className="text-xl font-bold text-gray-900">CheckPoint</span>
        </div>
        <nav className="space-y-1">
          {filteredItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium"
              activeProps={{
                className: 'bg-gray-900 text-white hover:bg-gray-800',
              }}
              inactiveProps={{
                className: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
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
        <div className="p-6 mt-auto">
          <Link
            to={settingsItem.to}
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium"
            activeProps={{
              className: 'bg-gray-900 text-white hover:bg-gray-800',
            }}
            inactiveProps={{
              className: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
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
