import { createFileRoute } from '@tanstack/react-router';
import EmployeeLayout from '../components/layout/EmployeeLayout';

export const Route = createFileRoute('/employee-dashboard')({
  component: EmployeeLayout,
});