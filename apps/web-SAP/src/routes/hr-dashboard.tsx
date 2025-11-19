import { createFileRoute } from '@tanstack/react-router';
import Layout from '../components/layout/Layout';

export const Route = createFileRoute('/hr-dashboard')({
  component: Layout,
});