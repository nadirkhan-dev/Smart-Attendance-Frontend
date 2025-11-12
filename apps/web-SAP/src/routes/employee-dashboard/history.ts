import { createFileRoute } from '@tanstack/react-router';
import History from '../../pages/employee-dashboard/History';

export const Route = createFileRoute('/employee-dashboard/history')({
  component: History,
});