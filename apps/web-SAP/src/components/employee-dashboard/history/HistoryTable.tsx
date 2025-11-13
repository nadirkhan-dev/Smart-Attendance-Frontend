import type{ HistoryEntry } from '../types/history';
import { format } from 'date-fns';
import { Eye, Calendar, Clock, MapPin } from 'lucide-react';

interface Props {
  data: HistoryEntry[];
}

const statusConfig = {
  'on-time': { label: 'On Time', color: 'bg-teal-100 text-teal-700' },
  'late': { label: 'Late', color: 'bg-orange-100 text-orange-700' },
  'wfh': { label: 'WFH', color: 'bg-blue-100 text-blue-700' },
  'absent': { label: 'Absent', color: 'bg-gray-100 text-gray-700' },
};

export default function HistoryTable({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            {['Date', 'Check In', 'Check Out', 'Duration', 'Location', 'Status', 'Report'].map((header) => (
              <th key={header} className="px-6 py-4 text-left text-sm font-semibold text-gray-800 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((entry) => {
            const config = statusConfig[entry.status];
            return (
              <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {format(new Date(entry.date), 'MMM d, yyyy')}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {entry.checkIn ? (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {entry.checkIn}
                    </div>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {entry.checkOut ? (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {entry.checkOut}
                    </div>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {entry.duration ? (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {entry.duration}
                    </div>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {entry.location ? (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      {entry.location}
                    </div>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
                    {config.label}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  {entry.hasReport ? (
                    <button className="flex items-center gap-2 text-gray-500 hover:text-green-700 cursor-pointer">
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}