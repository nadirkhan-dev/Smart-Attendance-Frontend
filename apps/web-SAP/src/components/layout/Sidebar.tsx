import { NavLink } from '@tanstack/react-router';
import { Home, Calendar, History, Briefcase, User } from 'lucide-react';

const menuItems = [
  { to: '/employee-dashboard', icon: Home, label: 'Dashboard' },
  { to: '/employee-dashboard/calendar', icon: Calendar, label: 'Calendar' },
  { to: '/employee-dashboard/history', icon: History, label: 'History' },
  { to: '/employee-dashboard/wfh-requests', icon: Briefcase, label: 'WFH Requests' },
  { to: '/employee-dashboard/profile', icon: User, label: 'Profile' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="text-xl font-bold">CheckPoint</span>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}