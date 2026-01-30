import { ResponsiveLine } from '@nivo/line';
import type { AttendanceData } from '../types/dashboard';
import { useState } from 'react';

interface Props {
  data: AttendanceData[];
  totalEmployees: number;
}

export default function WeeklyAttendanceChart({
  data,
  totalEmployees,
}: Props) {
  const [view, setView] = useState<'week' | 'month'>('week');

  const chartData = [
    {
      id: 'Attendance',
      data: data.map(d => ({
        x: d.day,
        y: d.attendance,
      })),
    },
  ];

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">
            Weekly Attendance
          </h3>
          <p className="text-xs sm:text-sm text-gray-500">
            Employees present vs total staff
          </p>
        </div>

        {/* TOGGLE (future use) */}
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
          {(['week', 'month'] as const).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 text-sm rounded-md transition
                ${view === v ? 'bg-white shadow text-gray-900' : 'text-gray-600'}
              `}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* CHART */}
      <div className="h-52 sm:h-64">
        <ResponsiveLine
          data={chartData}
          margin={{ top: 10, right: 10, bottom: 30, left: 40 }}

          xScale={{ type: 'point' }}

          yScale={{
            type: 'linear',
            min: 0,
            max: totalEmployees,
            stacked: false,
          }}

          axisBottom={{
            tickSize: 4,
            tickPadding: 4,
          }}

          axisLeft={{
            tickSize: 4,
            tickPadding: 4,
            tickValues: Math.min(totalEmployees, 10) > 5
              ? undefined
              : Array.from({ length: totalEmployees + 1 }, (_, i) => i),
          }}

          colors={['#14b8a6']}
          enablePoints
          pointSize={6}
          pointBorderWidth={2}
          enableArea
          areaOpacity={0.12}

          enableGridX={false}
          enableGridY

          lineWidth={2}
          animate
          motionConfig="gentle"

          theme={{
            axis: {
              ticks: {
                text: { fontSize: 10, fill: '#6b7280' },
              },
            },
            grid: {
              line: { stroke: '#e5e7eb', strokeDasharray: '2 2' },
            },
          }}
        />
      </div>
    </div>
  );
}