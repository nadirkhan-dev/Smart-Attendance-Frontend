import { Outlet } from '@tanstack/react-router';
// import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function EmployeeLayout() {
  return (
    <div className="flex ">
      {/* <Sidebar /> */}
      <div className="flex-1 ml-64">
        <Navbar />
        <main className="p-6 bg-red min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}