import { ResponsiveLine } from '@nivo/line';
import type { AttendanceData } from '../types/dashboard';
import { useState } from 'react';

interface Props {
  data: AttendanceData[];
}

export default function WeeklyAttendanceChart({ data }: Props) {
  const [view, setView] = useState<'week' | 'month'>('week');

  const chartData = [
    {
      id: 'attendance',
      data: data.map((d) => ({ x: d.day, y: d.attendance })),
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl  border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Weekly Attendance</h3>
          <p className="text-sm text-gray-500">Last 7 days overview</p>
        </div>
        <div className="flex gap-2  p-1 rounded-lg">
          {(['week', 'month'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                view === v ? 'bg-gray-100 text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="h-64">
        <ResponsiveLine
          data={chartData}
          margin={{ top: 20, right: 20, bottom: 40, left: 60 }}
          xScale={{ type: 'point' }}
          yScale={{ type: 'linear', min: 0, max: 280 }}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            legendOffset: 36,
            legendPosition: 'middle',
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickValues: [0, 65, 130, 195, 260],
          }}
          colors={['#14b8a6']}
          enablePoints={true}
          pointSize={8}
          pointColor={{ theme: 'background' }}
          pointBorderWidth={2}
          pointBorderColor={{ from: 'serieColor' }}
          enableArea={true}
          areaOpacity={0.1}
          areaBaselineValue={0}
          enableGridX={false}
          enableGridY={true}
          gridYValues={[0, 65, 130, 195, 260]}
          lineWidth={2}
          animate={true}
          motionConfig="gentle"
        />
      </div>
    </div>
  );
}