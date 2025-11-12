import { Calendar } from 'lucide-react';
import type { AttendanceLog } from '../types/dashboard';

interface Props {
  logs: Array<AttendanceLog>;
}

export default function RecentActivity({ logs }: Props) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium text-lg">Recent Activity</h3>
          <p className="text-sm text-gray-600 mt-2">Your attendance log</p>
        </div>
        <a href="#" className="text-sm text-primary hover:underline">
          View all
        </a>
      </div>

      <div className="space-y-3">
        {logs.map((log) => {
          const status =
            log.status === 'Late'
              ? {
                  border: 'border-orange-400',
                  bg: 'bg-orange-50',
                  text: 'text-orange-700',
                }
              : {
                  border: 'border-dark',
                  bg: 'bg-primary-light',
                  text: 'text-primary',
                };

          return (
            <div
              key={log.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium">{log.date}</p>
                  <p className="text-sm text-gray-600">{log.timeRange}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 min-w-[130px] justify-end">
                <p className="font-medium text-gray-700">{log.duration}</p>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-lg border ${status.border} ${status.bg} ${status.text}`}
                >
                  {log.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
