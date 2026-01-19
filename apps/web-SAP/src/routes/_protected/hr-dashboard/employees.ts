import { createFileRoute } from '@tanstack/react-router';
import Employees from '../../../pages/hr-dashboard/Employees';

export const Route = createFileRoute('/_protected/hr-dashboard/employees')({
  component: Employees,
});