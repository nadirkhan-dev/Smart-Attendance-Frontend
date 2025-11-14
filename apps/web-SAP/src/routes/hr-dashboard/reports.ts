import { createFileRoute } from '@tanstack/react-router';
import Reports from '../../pages/hr-dashboard/Employees';

export const Route = createFileRoute('/hr-dashboard/reports')({
  component: Reports,
});