import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Clock, MapPin, FileText, X } from 'lucide-react';
import { initialData } from '../data/calendarData';
import Button from '../../common/Button';
const statusConfig = {
  'on-time': { label: 'Present', color: 'bg-primary' },
  'late': { label: 'Late', color: 'bg-orange-500' },
  'wfh': { label: 'WFH', color: 'bg-blue-500' },
  'absent': { label: 'Absent', color: 'bg-red-500' },
  'in-progress': { label: 'Present', color: 'bg-primary' },
};

export default function AttendanceCalendar() {
  const [selectedDate, setSelectedDate] = useState<string>('2025-11-06');
  const [currentMonth, setCurrentMonth] = useState(10);
  const [currentYear, setCurrentYear] = useState(2025);

  const selectedDay = initialData.find((d) => d.date === selectedDate) || null;

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const days = [];
  for (let index = 0; index < firstDay; index++) {
    days.push(null);
  }
  for (let index = 1; index <= daysInMonth; index++) {
    days.push(index);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-2">
      <div className=" ">
        <div className="lg:col-span-2">
          <div className="flex  justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Attendance Calendar</h2>
              <p className="text-sm text-gray-500 mt-1">Track your monthly attendance</p>
            </div>
            <Button  variant="dark" >
              <Download className="w-4 h-4" />
              Download Summary
            </Button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-center gap-4 mb-6">
                <button onClick={handlePreviousMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h3 className="text-lg font-semibold text-gray-900 min-w-[200px] text-center">
                  {monthNames[currentMonth]} {currentYear}
                </h3>
                <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  if (day === null) {
                    return <div key={`empty-${index}`} className="aspect-square" />;
                  }

                  const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const dayData = initialData.find((d) => d.date === dateString);
                  const isSelected = selectedDate === dateString;
                  const isToday = dateString === '2025-11-06';

                  return (
                    <button
                      key={day}
                      onClick={() => dayData && setSelectedDate(dateString)}
                      className={`
              aspect-square flex flex-col items-center justify-center rounded-2xl text-sm font-medium transition-all
              ${dayData ? 'cursor-pointer hover:bg-gray-50' : 'cursor-default text-gray-400'}
              ${isSelected ? 'border-2 border-dark bg-teal-50' : 'border-2 border-gray-200'}
              ${isToday && !isSelected ? 'bg-gray-100' : ''}
            `}
                    >
                      <span className={isToday ? 'text-gray-900 font-medium text-lg' : 'text-gray-700 font-base text-lg'}>
                        {day}
                      </span>
                      {dayData && (
                        <div className={`w-2 h-2 rounded-full mt-1 ${statusConfig[dayData.status].color}`} />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                  <span>On Time</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-3 h-3 bg-orange-500 rounded-full" />
                  <span>Late</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span>WFH</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>Absent</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              {selectedDay ? (
                <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      November {selectedDate.split('-')[2]}
                    </h3>
                    <button
                      onClick={() => setSelectedDate('')}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-500 mb-4">Day details</p>

                  <div className="mb-6">
                    <span className="text-sm font-medium text-gray-700">Status</span>
                    <div className="flex items-center gap-2 mt-2">
                      <div className={`w-2 h-2 rounded-full ${statusConfig[selectedDay.status].color}`} />
                      <span className="text-sm font-medium text-gray-900">
                        {statusConfig[selectedDay.status].label}
                      </span>
                    </div>
                  </div>

                  {selectedDay.checkIn && (
                    <div className="space-y-4 mb-6">
                      <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                          <Clock className="w-4 h-4" />
                          <span>Check In</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900 ml-6">{selectedDay.checkIn}</p>
                      </div>

                      {selectedDay.checkOut && (
                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Clock className="w-4 h-4" />
                            <span>Check Out</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 ml-6">{selectedDay.checkOut}</p>
                        </div>
                      )}

                      {selectedDay.duration && (
                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Clock className="w-4 h-4" />
                            <span>Duration</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 ml-6">{selectedDay.duration}</p>
                        </div>
                      )}

                      {selectedDay.location && (
                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <MapPin className="w-4 h-4" />
                            <span>Location</span>
                          </div>
                          <p className="text-sm font-medium text-gray-900 ml-6">{selectedDay.location}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedDay.dailyReport && (
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <FileText className="w-4 h-4" />
                        <span>Daily Report</span>
                      </div>
                      <p className="text-sm text-gray-600">{selectedDay.dailyReport}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center justify-center h-64">
                  <p className="text-sm text-gray-500">Select a date to view details</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}