import { createFileRoute } from '@tanstack/react-router';
import Layout from '../components/layout/Layout';

export const Route = createFileRoute('/employee-dashboard')({
  component: Layout,
});