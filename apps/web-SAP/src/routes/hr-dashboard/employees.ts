import { createFileRoute } from '@tanstack/react-router';
import Employees from '../../pages/hr-dashboard/Employees';

export const Route = createFileRoute('/hr-dashboard/employees')({
  component: Employees,
});