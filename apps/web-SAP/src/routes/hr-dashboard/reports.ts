import { createFileRoute } from '@tanstack/react-router';
import Reports from '../../pages/hr-dashboard/Reports';

export const Route = createFileRoute('/hr-dashboard/reports')({
  component: Reports,
});