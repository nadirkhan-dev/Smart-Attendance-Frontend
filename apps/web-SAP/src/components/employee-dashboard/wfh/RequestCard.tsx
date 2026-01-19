
import { format } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';
import type { WfhRequest } from '../../../store/employee-dashboard/wfh/wfh.type';
import StatusBadge from './StatusBadge';

export default function RequestCard({ request }: { request: WfhRequest }) {
  const { startDate, endDate, reason, status, createdAt, comment } = request;

  const safeFormat = (value: string) =>
    value && !isNaN(new Date(value).getTime())
      ? format(new Date(value), 'MMM d, yyyy')
      : '—';

  const dateDisplay =
    startDate === endDate
      ? safeFormat(startDate!)
      : `${safeFormat(startDate!)} to ${safeFormat(endDate!)}`;
  const statusLower = status.toLowerCase() as "pending" | "approved" | "rejected";



  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 mt-2">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          {dateDisplay}
        </div>
        <StatusBadge status={statusLower} />
      </div>

      <p className="text-gray-700 font-medium mb-2">{reason}</p>

      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Clock className="w-3.5 h-3.5" />
        Submitted on {safeFormat(createdAt)}
      </div>

      {comment && status !== 'PENDING' && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium text-gray-900">HR Feedback</p>
          <p className="text-sm text-gray-600">{comment}</p>
        </div>
      )}
    </div>
  );
}