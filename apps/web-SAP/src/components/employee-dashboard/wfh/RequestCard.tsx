import { format } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';
import type { WFHRequest } from '../types/wfh';
import StatusBadge from './StatusBadge';
import HRFeedback from './HRFeedback';

export default function RequestCard({ request }: { request: WFHRequest }) {
  const { date, reason, submittedOn, status, hrFeedback } = request;

  const safeFormat = (value?: string) =>
    value && !isNaN(new Date(value).getTime())
      ? format(new Date(value), 'MMM d, yyyy')
      : '—';

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200 mt-2">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          {safeFormat(date)}
        </div>
        <StatusBadge status={status} />
      </div>

      <p className="text-gray-700 font-medium mb-2">{reason}</p>

      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Clock className="w-3.5 h-3.5" />
        Submitted on {safeFormat(submittedOn)}
      </div>

      {hrFeedback && (
        <HRFeedback
          feedback={hrFeedback}
          type={status === 'approved' ? 'approved' : 'rejected'}
        />
      )}
    </div>
  );
}
