// import StatsCards from '../../components/hr-dashboard/dashboard/StatsCards';
// import WeeklyAttendanceChart from '../../components/hr-dashboard/dashboard/WeeklyAttendanceChart';
// import EmployeeList from '../../components/hr-dashboard/dashboard/EmployeeList';
// import { mockDashboardData } from '../../components/hr-dashboard/data/dashboardData';
// import type { DashboardData } from '../../components/hr-dashboard/types/dashboard';

// export default function HRDashboard() {
//   const data: DashboardData = mockDashboardData;

//   return (
//     <div className="space-y-6">
//       <StatsCards stats={data.stats} />

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2">
//           <WeeklyAttendanceChart data={data.weeklyAttendance} />
//         </div>
//         <EmployeeList
//           employees={data.lateArrivals}
//           title="Late Arrivals"
//           subtitle="Today"
//         />
//       </div>

//       <EmployeeList
//         employees={data.recentCheckIns}
//         title="Recent Check-ins"
//         subtitle="Latest activity"
//       />
//     </div>
//   );
// }


import { useEffect, useState } from 'react';
import StatsCards from '../../components/hr-dashboard/dashboard/StatsCards';
import WeeklyAttendanceChart from '../../components/hr-dashboard/dashboard/WeeklyAttendanceChart';
import EmployeeList from '../../components/hr-dashboard/dashboard/EmployeeList';
import { mockDashboardData } from '../../components/hr-dashboard/data/dashboardData';
import type { DashboardData } from '../../components/hr-dashboard/types/dashboard';

export default function HRDashboard() {
  const [data, setData] = useState<DashboardData>(mockDashboardData);

  useEffect(() => {
    const handler = (searchFilterEvent: Event) => {
      const customEvent = searchFilterEvent as CustomEvent<Array<{ name: string }>>;
      const filtered = customEvent.detail;

      if (!filtered || filtered.length === 0) {
        setData(mockDashboardData);
        return;
      }

      // Filter late arrivals + recent check-ins
      setData({
        ...mockDashboardData,
        lateArrivals: mockDashboardData.lateArrivals.filter((emp) =>
          filtered.some((f: { name: string }) => f.name === emp.name)
        ),
        recentCheckIns: mockDashboardData.recentCheckIns.filter((emp) =>
          filtered.some((f: { name: string }) => f.name === emp.name)
        ),
      });
    };

    window.addEventListener('search-filter', handler);
    return () => window.removeEventListener('search-filter', handler);
  }, []);

  return (
    <div className="space-y-6">
      <StatsCards stats={data.stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeeklyAttendanceChart data={data.weeklyAttendance} />
        </div>
        <EmployeeList
          employees={data.lateArrivals}
          title="Late Arrivals"
          subtitle="Today"
        />
      </div>

      <EmployeeList
        employees={data.recentCheckIns}
        title="Recent Check-ins"
        subtitle="Latest activity"
      />
    </div>
  );
}
