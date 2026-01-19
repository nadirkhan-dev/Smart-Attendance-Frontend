import { createFileRoute } from '@tanstack/react-router';
import Settings from '../../../pages/hr-dashboard/Settings';

export const Route = createFileRoute('/_protected/hr-dashboard/settings')({
  component: Settings,
});