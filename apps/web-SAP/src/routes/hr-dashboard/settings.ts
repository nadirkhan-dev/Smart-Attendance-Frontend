import { createFileRoute } from '@tanstack/react-router';
import Settings from '../../pages/hr-dashboard/Settings';

export const Route = createFileRoute('/hr-dashboard/settings')({
  component: Settings,
});