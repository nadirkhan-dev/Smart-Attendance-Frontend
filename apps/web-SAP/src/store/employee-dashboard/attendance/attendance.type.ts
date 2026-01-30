

export type AttendanceStatus =
  | "not-started"
  | "checked-in"
  | "checked-out";

export interface AttendanceStatusResponse {
  status: AttendanceStatus ;
  checkInTime?: string | null;
  location?: string | null;

}

export interface AttendanceStatusProps {
  
  onCheckIn: () => void;
  onStepIn: () => void;
  onStepOut: () => void;
  onCheckOut: () => void;
}
