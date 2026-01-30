import { useEffect, useState } from "react";
import { MapPin, Clock, LogOut, Play, Pause } from "lucide-react";
import { format } from "date-fns";
import type { AttendanceStatusData } from "../types/attendanceStatus";
import Button from "../../common/Button";
import DailyReportModal from "./DailyReportModal";

interface Props {
    data: AttendanceStatusData;
    onCheckIn: () => void;
    onCheckOut: () => void;
    onStepIn: () => void;
    onStepOut: () => void;
}

export default function AttendanceStatus({
    data,
    onCheckIn,
    onCheckOut,
    onStepIn,
    onStepOut,
}: Props) {
    const [timeElapsed, setTimeElapsed] = useState("0h 0m");
    const [showReportModal, setShowReportModal] = useState(false);

    const today = format(new Date(), "EEEE, MMMM d");
    const currentTime = format(new Date(), "hh:mm a");

    const isCheckedIn = data.attendanceStatus === "checked-in";
    const isCheckedOut = data.attendanceStatus === "checked-out";

    const isSteppedOut = data.isSteppedOut;

    useEffect(() => {
        if (!data.checkInTime || !isCheckedIn) return;

        const interval = setInterval(() => {
            const start = new Date(data.checkInTime!);
            const now = new Date();
            const diff = now.getTime() - start.getTime();
            const h = Math.floor(diff / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            setTimeElapsed(`${h}h ${m}m`);
        }, 60000);

        return () => clearInterval(interval);
    }, [data.checkInTime, isCheckedIn]);

    return (
        <>
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm">
                {/* HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <div>
                        <h2 className="text-lg font-medium">Attendance Status</h2>
                        <p className="text-sm text-gray-600 mt-1">
                            Today - {today}
                        </p>
                    </div>

                    <div className="sm:text-right">
                        <p className="text-sm text-gray-600">Current Time</p>
                        <p className="text-xl sm:text-2xl font-bold">{currentTime}</p>
                    </div>
                </div>

                {isCheckedIn ? (
                    <>
                        {/* STATUS + ACTIONS */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                            <div>
                                <p className="text-xl font-semibold">
                                    {isSteppedOut ? "Stepped Out" : "Checked In"}
                                </p>
                                <p className="text-sm text-gray-600">
                                    Since {format(new Date(data.checkInTime!), "hh:mm a")}
                                </p>
                            </div>

                            {/* BUTTONS */}
                            <div className="flex flex-col min-[425px]:flex-row gap-2 w-full sm:w-auto">
                                {!isSteppedOut ? (
                                    <Button variant="primary" onClick={onStepOut}>
                                        <Pause className="w-4 h-4" /> Step Out
                                    </Button>
                                ) : (
                                    <Button variant="orange" onClick={onStepIn}>
                                        <Play className="w-4 h-4" /> Step In
                                    </Button>
                                )}

                                <Button
                                    variant="dark"
                                    onClick={() => setShowReportModal(true)}
                                >
                                    <LogOut className="w-4 h-4" /> Check Out
                                </Button>
                            </div>
                        </div>

                        {/* META INFO */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600">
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
                ) : isCheckedOut ? (
                    <div className="py-6 text-center text-gray-500">
                        You already checked out today.
                    </div>
                ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-6">
                        <div>
                            <p className="text-lg font-medium text-gray-700">
                                Start your work
                            </p>
                            <p className="text-sm text-gray-500">
                                Check in to begin tracking
                            </p>
                        </div>

                        <Button variant="primary" onClick={onCheckIn}>
                            <Play className="w-4 h-4" /> Check In
                        </Button>
                    </div>
                )}
            </div>

            <DailyReportModal
                isOpen={showReportModal}
                onClose={() => setShowReportModal(false)}
                onSubmit={() => {
                    setShowReportModal(false);
                    onCheckOut();
                }}
                onSkip={() => {
                    setShowReportModal(false);
                    onCheckOut();
                }}
            />
        </>
    );
}
