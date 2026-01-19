import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Clock,
  FileText,
  X,
} from 'lucide-react';
import Button from '../../common/Button';
import { attendanceCalendarApi } from '../../../store/employee-dashboard/calendar/calendar.api';
import { useAuthStore } from '../../../store/auth/auth.store';

/* ---------------- Types ---------------- */
type AttendanceDay = {
  date: string;
  status: 'on-time' | 'late' | 'wfh' | 'absent';
  checkIn?: string;
  checkOut?: string;
  dailyReport?: string;
};

/* ---------------- Status UI ---------------- */
const statusConfig: Record<AttendanceDay['status'], { label: string; color: string }> = {
  'on-time': { label: 'Present', color: 'bg-primary' },
  late: { label: 'Late', color: 'bg-orange-500' },
  wfh: { label: 'WFH', color: 'bg-blue-500' },
  absent: { label: 'Absent', color: 'bg-red-500' },
};

/* ---------------- Status mapping ---------------- */
const STATUS_MAP: Record<string, AttendanceDay['status']> = {
  ON_TIME: 'on-time',
  LATE: 'late',
  WFH: 'wfh',
  ABSENT: 'absent',
};

/* ---------------- Normalizer ---------------- */
function normalizeAttendanceCalendar(events: any[]): AttendanceDay[] {
  return events.map((event) => ({
    date: event.start.split('T')[0],
    status: STATUS_MAP[event.title] ?? 'on-time',
    checkIn: event.start,
    checkOut: event.end,
    dailyReport: event.description,
  }));
}

/* ---------------- Time Formatter ---------------- */
const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function AttendanceCalendar() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState('');
  const [data, setData] = useState<AttendanceDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* ---------------- Fetch attendance calendar ---------------- */
  useEffect(() => {
    if (!accessToken) {
      setError('You are not logged in.');
      return;
    }

    const fetchCalendar = async () => {
      setLoading(true);
      setError(null);
      try {
        const events = await attendanceCalendarApi.myCalendar(); // <-- remove accessToken here
        setData(normalizeAttendanceCalendar(events));
      } catch (err: unknown) {
        console.error('API Error:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch calendar');
      } finally {
        setLoading(false);
      }
    };

    fetchCalendar();
  }, [accessToken]);

  /* ---------------- Month filter ---------------- */
  const monthData = useMemo(() => {
    return data.filter((d) => {
      const [y, m] = d.date.split('-').map(Number);
      return y === currentYear && m === currentMonth + 1;
    });
  }, [data, currentMonth, currentYear]);

  const selectedDay = useMemo(
    () => monthData.find((d) => d.date === selectedDate) || null,
    [monthData, selectedDate]
  );

  /* ---------------- Calendar helpers ---------------- */
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  /* ---------------- Navigation ---------------- */
  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDate('');
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDate('');
  };

  /* ---------------- Render ---------------- */
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Attendance Calendar</h2>
          <p className="text-sm text-gray-500">Track your monthly attendance</p>
        </div>
        <Button variant="dark">
          <Download className="w-4 h-4" />
          Download Summary
        </Button>
      </div>

      {error && (
        <p className="text-red-500 mb-4 text-center">{error}</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CALENDAR */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex justify-center items-center gap-4 mb-6">
            <button onClick={handlePreviousMonth}><ChevronLeft /></button>
            <h3 className="text-lg font-semibold min-w-[200px] text-center">
              {monthNames[currentMonth]} {currentYear}
            </h3>
            <button onClick={handleNextMonth}><ChevronRight /></button>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="text-center text-sm text-gray-500">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => {
              if (!day) return <div key={`empty-${index}`} />;

              const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayData = monthData.find((d) => d.date === dateString);

              return (
                <button
                  key={`day-${dateString}`} // unique key
                  onClick={() => dayData && setSelectedDate(dateString)}
                  className={`aspect-square rounded-xl border-2 flex flex-col items-center justify-center
                    ${dayData ? 'hover:bg-gray-50' : 'text-gray-300'}
                    ${selectedDate === dateString ? 'border-dark bg-teal-50' : 'border-gray-200'}
                  `}
                >
                  <span className="text-lg">{day}</span>
                  {dayData && (
                    <div className={`w-2 h-2 rounded-full mt-1 ${statusConfig[dayData.status].color}`} />
                  )}
                </button>
              );
            })}
          </div>

          {loading && (
            <p className="text-center mt-4 text-sm text-gray-500">Loading…</p>
          )}
        </div>

        {/* DETAILS */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          {selectedDay ? (
            <>
              <div className="flex justify-between mb-4">
                <h3 className="text-lg font-semibold">{selectedDay.date}</h3>
                <button onClick={() => setSelectedDate('')}>
                  <X />
                </button>
              </div>

              <div className="mb-4">
                <span className="text-sm text-gray-500">Status</span>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`w-2 h-2 rounded-full ${statusConfig[selectedDay.status].color}`} />
                  <span>{statusConfig[selectedDay.status].label}</span>
                </div>
              </div>

              {selectedDay.checkIn && (
                <div className="space-y-3">
                  <Info icon={Clock} label="Check In" value={formatTime(selectedDay.checkIn)} />
                  {selectedDay.checkOut && (
                    <Info icon={Clock} label="Check Out" value={formatTime(selectedDay.checkOut)} />
                  )}
                </div>
              )}

              {selectedDay.dailyReport && (
                <div className="mt-4 bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4" />
                    <span className="text-sm font-medium">Daily Report</span>
                  </div>
                  <p className="text-sm text-gray-600">{selectedDay.dailyReport}</p>
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-gray-500 text-center">
              Select a date to view details
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Helper ---------------- */
function Info({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <Icon className="w-4 h-4" />
        {label}
      </div>
      <p className="ml-6 text-sm font-medium">{value}</p>
    </div>
  );
}
