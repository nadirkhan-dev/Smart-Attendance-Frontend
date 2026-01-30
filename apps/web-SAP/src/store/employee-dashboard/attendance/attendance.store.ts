import { create } from "zustand";

type AttendanceState = {
  status: "checked-in" | "checked-out" | "stepped-in" | "stepped-out";
  setStatus: (s: AttendanceState["status"]) => void;
};

export const useAttendanceStore = create<AttendanceState>((set) => ({
  status: "checked-out",
  setStatus: (status) => set({ status }),
}));
