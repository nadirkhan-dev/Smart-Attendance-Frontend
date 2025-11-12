import { createFileRoute } from '@tanstack/react-router';
import Dashboard from '../../pages/employee-dashboard/Dashboard';

export const Route = createFileRoute('/employee-dashboard/')({
  component: Dashboard,
});