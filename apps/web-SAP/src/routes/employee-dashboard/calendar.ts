   import { createFileRoute } from '@tanstack/react-router';
import Calendar from '../../pages/employee-dashboard/Calendar';

export const Route = createFileRoute('/employee-dashboard/calendar')({
  component: Calendar,
});