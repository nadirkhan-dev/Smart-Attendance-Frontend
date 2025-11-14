import { createFileRoute } from '@tanstack/react-router';
import Dashboard from '../../pages/hr-dashboard/Dashboard';

export const Route = createFileRoute('/hr-dashboard/')({
  component: Dashboard,
});