import { createFileRoute } from '@tanstack/react-router';
import Profile from '../../../pages/employee-dashboard/Profile';

export const Route = createFileRoute('/_protected/employee-dashboard/profile')({
  component: Profile,
});