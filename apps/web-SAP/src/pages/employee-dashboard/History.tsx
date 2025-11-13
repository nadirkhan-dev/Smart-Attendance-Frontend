import { useState, useMemo } from 'react';
import { Download,  Calendar, Clock, FileText, Eye, MapPin } from 'lucide-react';
import { historyData, historyStats } from '../../components/employee-dashboard/data/historyData';
import StatsCard from '../../components/employee-dashboard/history/StatsCard';
import SearchBar from '../../components/common/SearchBar';
import FilterChips from '../../components/common/FilterChips';
import Button from '../../components/common/Button';
import { format } from 'date-fns';
import type { Column } from '../../components/common/Table';
import DataTable from '../../components/common/Table';
const columns: Column<typeof historyData[0]>[] = [
  {
    key: 'date',
    header: 'Date',
    render: (item) => (
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-400" />
        {format(new Date(item.date), 'MMM d, yyyy')}
      </div>
    ),
  },
  {
    key: 'checkIn',
    header: 'Check In',
    render: (item) =>
      item.checkIn ? (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          {item.checkIn}
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: 'checkOut',
    header: 'Check Out',
    render: (item) =>
      item.checkOut ? (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          {item.checkOut}
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: 'duration',
    header: 'Duration',
    render: (item) =>
      item.duration ? (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          {item.duration}
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: 'location',
    header: 'Location',
    render: (item) =>
      item.location ? (
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          {item.location}
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: 'status',
    header: 'Status',
    render: (item) => {
      const config = {
        'on-time': { label: 'On Time', color: 'bg-teal-100 text-teal-700' },
        late: { label: 'Late', color: 'bg-orange-100 text-orange-700' },
        wfh: { label: 'WFH', color: 'bg-blue-100 text-blue-700' },
        absent: { label: 'Absent', color: 'bg-gray-100 text-gray-700' },
      }[item.status];
      return (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.color}`}
        >
          {config.label}
        </span>
      );
    },
  },
  {
    key: 'actions',
    header: 'Report',
    render: (item) =>
      item.hasReport ? (
        <button className="flex items-center gap-2 text-gray-500 hover:text-green-700">
          <Eye className="w-4 h-4" />
          View
        </button>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
];

export default function History() {
  const [filteredData, setFilteredData] = useState(historyData);
  const [filter, setFilter] = useState<string>('all');

  const chips = [
    { label: 'All', value: 'all', active: filter === 'all', onClick: () => setFilter('all') },
    { label: 'Present', value: 'on-time', active: filter === 'on-time', onClick: () => setFilter('on-time') },
    { label: 'Late', value: 'late', active: filter === 'late', onClick: () => setFilter('late') },
    { label: 'WFH', value: 'wfh', active: filter === 'wfh', onClick: () => setFilter('wfh') },
    { label: 'Absent', value: 'absent', active: filter === 'absent', onClick: () => setFilter('absent') },
  ];

  const finalData = useMemo(() => {
    let result = filteredData;
    if (filter !== 'all') {
      result = result.filter((d) => d.status === filter);
    }
    return result;
  }, [filteredData, filter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Attendance History</h2>
          <p className="text-sm text-gray-600">{historyStats.totalRecords} records total</p>
        </div>
        <Button variant="dark">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard
          icon={<Calendar className="w-6 h-6 text-white" />}
          label="Attendance Rate"
          value={`${historyStats.attendanceRate}%`}
          color="bg-primary"
        />
        <StatsCard
          icon={<Clock className="w-6 h-6 text-white" />}
          label="Total Hours"
          value={`${historyStats.totalHours}h`}
          color="bg-blue-400"
        />
        <StatsCard
          icon={<FileText className="w-6 h-6 text-white" />}
          label="Reports Submitted"
          value={historyStats.reportsSubmitted}
          color="bg-orange-400"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between border border-gray-200 rounded-xl bg-white p-4">
        <SearchBar
          data={historyData}
          searchKeys={['date']}
          placeholder="Search by date..."
          onFilter={setFilteredData}
          formatSearchValue={(_, item) => {
            const date = new Date(item.date);
            return [
              format(date, 'MMM d, yyyy'),
              format(date, 'MMM d'),
              format(date, 'd'),
              format(date, 'MMM'),
              format(date, 'yyyy'),
              item.date.replace(/-/g, ''),
            ].join(' ');
          }}
        />
        <div className="flex gap-2 items-center">
          <FilterChips chips={chips} />
        </div>
      </div>

      <DataTable columns={columns} data={finalData} rowKey="id" />
    </div>
  );
}