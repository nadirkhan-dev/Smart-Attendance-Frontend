import StatsCards from '../../components/employee-dashboard/dashboard/StatsCards';
import AttendanceStatus from '../../components/employee-dashboard/dashboard/AttendanceStatus';
import { dashboardData } from '../../components/employee-dashboard/data/dashboardData';
import RecentActivity from '../../components/employee-dashboard/dashboard/RecentActivity';
import { useState } from 'react';

export default function Dashboard() {
  const [data, setData] = useState(dashboardData);

  const handleCheckIn = (time: string) => {
    setData((previous) => ({
      ...previous,
      attendanceStatus: 'checked-in',
      checkInTime: time,
    }));
  };

  const handleCheckOut = () => {
    setData((previous) => ({
      ...previous,
      attendanceStatus: 'checked-out',
      checkInTime: undefined,
      timeElapsed: undefined,
    }));
  };

  return (
    <div className="space-y-6">
      <AttendanceStatus data={data} onCheckIn={handleCheckIn} onCheckOut={handleCheckOut} />
      <StatsCards stats={data.stats} />
      <RecentActivity logs={data.recentActivity} />
    </div>
  );
}