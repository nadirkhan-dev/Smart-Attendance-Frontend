import { Link } from '@tanstack/react-router';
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
    <aside className="w-64 border-r border-gray-200  h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <img alt="Company Logo" className="h-5 w-5" src="/logo.svg" />
          </div>
          <span className="text-xl font-bold">CheckPoint</span>
        </div>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-gray-600 hover:bg-gray-100"
              activeProps={{
                className:
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors bg-gray-900 text-white hover:bg-gray-900',
              }}
              activeOptions={{ exact: true }} 
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
