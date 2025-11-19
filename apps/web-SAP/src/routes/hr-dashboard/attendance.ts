import { createFileRoute } from '@tanstack/react-router';
import Attendance from '../../pages/hr-dashboard/Attendance';

export const Route = createFileRoute('/hr-dashboard/attendance')({
  component: Attendance,
});