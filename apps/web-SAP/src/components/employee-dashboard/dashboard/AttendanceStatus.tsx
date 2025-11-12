import { useState } from 'react';
import { MapPin, Clock, LogOut, Play } from 'lucide-react';
import { format } from 'date-fns';
import type { DashboardData } from '../types/dashboard';
import Button from '../../common/Button';
import DailyReportModal from './DailyReportModal';

interface Props {
    data: DashboardData;
    onCheckIn: (time: string) => void;
    onCheckOut: () => void;
}

export default function AttendanceStatus({ data, onCheckIn, onCheckOut }: Props) {
    const [localStatus, setLocalStatus] = useState(data.attendanceStatus);
    const [checkInTime, setCheckInTime] = useState(data.checkInTime);
    const [timeElapsed, setTimeElapsed] = useState(data.timeElapsed);
    const [showReportModal, setShowReportModal] = useState(false);

    const today = format(new Date(), 'EEEE, MMMM d');
    const currentTime = format(new Date(), 'hh:mm a');

    const calculateElapsed = (start: string) => {
        const [startHourRaw, startMinuteRaw, periodRaw] = start.split(/:| /);
        const startHour = Number(startHourRaw) || 0;
        const startMinute = Number(startMinuteRaw ?? '0') || 0;
        const period = (periodRaw ?? '').toUpperCase();
        const start24 = period === 'PM' && startHour !== 12 ? startHour + 12 : (period === 'AM' && startHour === 12 ? 0 : startHour);
        const startDate = new Date();
        startDate.setHours(start24, startMinute, 0, 0);

        const now = new Date();
        const diff = now.getTime() - startDate.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        return `${hours}h ${minutes}m`;
    };

    const handleCheckIn = () => {
        const time = currentTime;
        setCheckInTime(time);
        setLocalStatus('checked-in');
        setTimeElapsed('0h 0m');
        onCheckIn(time);

        const interval = setInterval(() => {
            setTimeElapsed(calculateElapsed(time));
        }, 60000);
        return () => { clearInterval(interval); };
    };
    const handleCheckOutClick = () => {
        setShowReportModal(true);
    };

    const handleReportSubmit = (formData: unknown) => {
        console.log('Report submitted:', formData);
        setLocalStatus('checked-out');
        onCheckOut();
    };

    const handleSkipReport = () => {
        setLocalStatus('checked-out');
        onCheckOut();
    };

    const isCheckedIn = localStatus === 'checked-in';

    return (
        <>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-medium">Attendance Status</h2>
                        <p className="text-sm text-gray-600 mt-1">Today - {today}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-600">Current Time</p>
                        <p className="text-2xl font-bold">{currentTime}</p>
                    </div>
                </div>

                {isCheckedIn ? (
                    <>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                                    <img
                                        alt="Company Logo"
                                        className="h-5 w-5"
                                        src="/logo.svg"
                                    />                            </div>
                                <div>
                                    <p className="text-xl font-semibold ">Checked In</p>
                                    <p className="text-sm text-gray-600">Since {checkInTime}</p>
                                </div>
                            </div>
                            <Button
                                variant="dark"
                                className="px-6 py-3 font-medium flex items-center gap-2"
                                onClick={handleCheckOutClick}
                            >
                                <LogOut className="w-4 h-4" />
                                Check Out
                            </Button>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{data.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{timeElapsed} elapsed</span>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-between py-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center">
                                <Play className="w-5 h-5 text-gray-500" />
                            </div>
                            <div>
                                <p className="text-lg font-medium text-gray-700">Start your work</p>
                                <p className="text-sm text-gray-500">Check in to begin tracking</p>
                            </div>
                        </div>
                        <Button
                            variant="primary"
                            className="px-6 py-3 font-medium flex items-center gap-2"
                            onClick={handleCheckIn}
                        >
                            <img
                                alt="Company Logo"
                                className="h-5 w-5"
                                src="/logo.svg"
                            />
                            Check In
                        </Button>
                    </div>
                )}
            </div>
            {/* Modal */}
            <DailyReportModal
                isOpen={showReportModal}
                onClose={() => setShowReportModal(false)}
                onSubmit={handleReportSubmit}
                onSkip={handleSkipReport}
            />
        </>
    );
}