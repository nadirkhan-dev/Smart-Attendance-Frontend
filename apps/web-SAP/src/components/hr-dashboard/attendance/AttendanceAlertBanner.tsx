import { AlertCircle } from 'lucide-react';
import Button from '../../common/Button';

interface Props {
  count: number;
}

export default function AttendanceAlertBanner({ count }: Props) {
  if (count === 0) return null;

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600" />
        <div>
          <p className="text-sm font-medium text-amber-900">
            {count} employees missing check-out today
          </p>
          <p className="text-xs text-amber-700">— Action may be required</p>
        </div>
      </div>
      <Button variant="dark" size="sm">
        Resolve Now
      </Button>
    </div>
  );
}
