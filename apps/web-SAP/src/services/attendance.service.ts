
import { attendanceApi } from "../store/employee-dashboard/attendance/attendance.api";

export const getAttendanceStatusMe = attendanceApi.statusMe;
export const checkIn = attendanceApi.checkIn;
export const stepIn = attendanceApi.stepIn;
export const stepOut = attendanceApi.stepOut;
export const checkOut = attendanceApi.checkOut;
