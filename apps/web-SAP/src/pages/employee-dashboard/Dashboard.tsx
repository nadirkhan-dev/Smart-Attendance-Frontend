import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AttendanceStatus from "../../components/employee-dashboard/dashboard/AttendanceStatus";
import StatsCards from "../../components/employee-dashboard/dashboard/StatsCards";
import RecentActivity from "../../components/employee-dashboard/dashboard/RecentActivity";

import { attendanceApi } from "../../store/employee-dashboard/attendance/attendance.api";
import { getMobileHomeStats } from "../../store/employee-dashboard/attendance/HomeStat.api";
import { normalizeAttendanceStatus } from "../../helpers/normalizeAttendance";

import { getCurrentLocation } from "../../helpers/getCurrentLocation";
import { getTimezone } from "../../helpers/timezone";
import { generateUUID } from "../../helpers/generateUUID";
import { normalizeHomeStats } from "../../helpers/normalizeHomeStats";

export default function Dashboard() {
  const qc = useQueryClient();

  const statusQuery = useQuery({
    queryKey: ["attendance-status"],
    queryFn: attendanceApi.statusMe,
    select: normalizeAttendanceStatus,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const statsQuery = useQuery({
    queryKey: ["mobile-home-stats"],
    queryFn: getMobileHomeStats,
    select: normalizeHomeStats,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const getPayload = async () => {
    try {
      const geo = await getCurrentLocation();
      return {
        locationId: generateUUID(),
        location: "Main Office",
        lat: geo.lat,
        lng: geo.lng,
        timezone: getTimezone(),
      };
    } catch {
      return {
        locationId: generateUUID(),
        location: "Unknown",
        lat: null,
        lng: null,
        timezone: getTimezone(),
      };
    }
  };

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["attendance-status"] });
    qc.invalidateQueries({ queryKey: ["mobile-home-stats"] });
  };

  const checkInMutation = useMutation({
    mutationFn: attendanceApi.checkIn,
    onSuccess: refresh,
  });

  const stepInMutation = useMutation({
    mutationFn: attendanceApi.stepIn,
    onSuccess: refresh,
  });

  const stepOutMutation = useMutation({
    mutationFn: attendanceApi.stepOut,
    onSuccess: refresh,
  });

  const checkOutMutation = useMutation({
    mutationFn: attendanceApi.checkOut,
    onSuccess: refresh,
  });

  if (statusQuery.isLoading || statsQuery.isLoading) return null;
  if (!statusQuery.data || !statsQuery.data) return null;

  return (
    <div className="px-3 sm:px-4 lg:px-6 space-y-4 sm:space-y-6">
      <AttendanceStatus
        data={statusQuery.data}
        onCheckIn={async () => {
          const payload = await getPayload();
          checkInMutation.mutate(payload);
        }}
        onStepIn={() => stepInMutation.mutate()}
        onStepOut={() => stepOutMutation.mutate()}
        onCheckOut={() => checkOutMutation.mutate()}
      />

      <StatsCards stats={statsQuery.data} />

      {/* optional */}
      <RecentActivity logs={[]} />
    </div>
  );
}
