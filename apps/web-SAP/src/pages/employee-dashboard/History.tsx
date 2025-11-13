import { useState, useMemo } from 'react';
import { Download,  Calendar, Clock, FileText } from 'lucide-react';
import { historyData, historyStats } from '../../components/employee-dashboard/data/historyData';
import StatsCard from '../../components/employee-dashboard/history/StatsCard';
import SearchBar from '../../components/employee-dashboard/history/SearchBar';
import FilterChips from '../../components/employee-dashboard/history/FilterChips';
import HistoryTable from '../../components/employee-dashboard/history/HistoryTable';
import Button from '../../components/common/Button';

export default function History() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  const filteredData = useMemo(() => {
    let filtered = historyData;

    if (search) {
      filtered = filtered.filter((d) =>
        d.date.includes(search.replace(/-/g, ''))
      );
    }

    if (filter !== 'all') {
      filtered = filtered.filter((d) => d.status === filter);
    }

    return filtered;
  }, [search, filter]);

  const chips = [
    { label: 'All', value: 'all', active: filter === 'all', onClick: () => setFilter('all') },
    { label: 'Present', value: 'on-time', active: filter === 'on-time', onClick: () => setFilter('on-time') },
    { label: 'Late', value: 'late', active: filter === 'late', onClick: () => setFilter('late') },
    { label: 'WFH', value: 'wfh', active: filter === 'wfh', onClick: () => setFilter('wfh') },
    { label: 'Absent', value: 'absent', active: filter === 'absent', onClick: () => setFilter('absent') },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Attendance History</h2>
          <p className="text-sm text-gray-600">{historyStats.totalRecords} records total</p>
        </div>
        <Button variant="dark" >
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
        <SearchBar value={search} onChange={setSearch} />
        <div className="flex gap-2 items-center">
          <FilterChips chips={chips} />
          {/* <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm flex items-center gap-2 hover:bg-gray-200">
            More Filters
          </button> */}
        </div>
      </div>

      <HistoryTable data={filteredData} />
    </div>
  );
}