import { api } from "../../api/axios";

export const attendanceApi = {
  statusMe: async () => {
    const res = await api.get("/api/attendance/status/me");
    return res.data.data;
  },

  checkIn: (payload: any) =>
    api.post("/api/attendance/check-in", payload),

  stepIn: () =>
    api.post("/api/attendance/step-in"),

  stepOut: () =>
    api.post("/api/attendance/step-out"),

  checkOut: () =>
    api.post("/api/attendance/check-out"),
};
