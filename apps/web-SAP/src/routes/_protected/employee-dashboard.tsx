import { createFileRoute } from '@tanstack/react-router';
import Layout from '../../components/layout/Layout';

export const Route = createFileRoute('/_protected/employee-dashboard')({
    component: Layout,
});