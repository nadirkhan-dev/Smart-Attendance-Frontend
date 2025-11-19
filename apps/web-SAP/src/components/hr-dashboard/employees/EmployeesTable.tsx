import type { Column } from '../../common/Table';
import type { Employee } from "../types/employeeTypes";
import { Clock, MoreVertical } from 'lucide-react';

const statusConfig: Record<Employee['status'], { label: string; color: string }> = {
  'Checked In': { label: 'Checked In', color: 'bg-teal-100 text-teal-700' },
  'Late': { label: 'Late', color: 'bg-orange-100 text-orange-700' },
  'Remote': { label: 'Remote', color: 'bg-blue-100 text-blue-700' },
  'Absent': { label: 'Absent', color: 'bg-gray-100 text-gray-700' },
};

export const employeeColumns: Column<Employee>[] = [
  {
    key: 'name',
    header: 'Employee',
    render: (item) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-xs font-medium text-gray-600">
            {item.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <span className="font-medium text-gray-900">{item.name}</span>
      </div>
    ),
  },
  {
    key: 'department',
    header: 'Department',
    render: (item) => <span className="text-gray-700">{item.department}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (item) => (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusConfig[item.status].color}`}
      >
        {statusConfig[item.status].label}
      </span>
    ),
  },
  {
    key: 'checkIn',
    header: 'Check In',
    render: (item) =>
      item.checkIn !== '-' ? (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700">{item.checkIn}</span>
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: 'checkOut',
    header: 'Check Out',
    render: (item) =>
      item.checkOut !== '-' ? (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700">{item.checkOut}</span>
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: 'actions',
    header: '',
    render: () => (
      <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
        <MoreVertical className="w-4 h-4 text-gray-500" />
      </button>
    ),
  },
];