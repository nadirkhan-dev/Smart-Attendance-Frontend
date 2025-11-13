import { Bell } from 'lucide-react';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

export default function Navbar() {
  const greeting = getGreeting();
  const userName = 'John Doe'; 
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-medium ">{greeting},</p>
          <p className="text-lg font-medium">{userName}</p>
          <p className="text-sm text-gray-500">{today}</p>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Bell className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-md font-medium mr-2">{userName}</span>
          </div>
        </div>
      </div>
    </header>
  );
}