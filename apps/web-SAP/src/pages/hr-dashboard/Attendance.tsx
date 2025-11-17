import { useState, useMemo } from 'react';
import { Download, Edit3, Save } from 'lucide-react';
import AttendanceAlertBanner from '../../components/hr-dashboard/attendance/AttendanceAlertBanner';
import FilterChips from '../../components/common/FilterChips';
import SearchBar from '../../components/common/SearchBar';
import Button from '../../components/common/Button';
import DataTable from '../../components/common/Table';

import { attendanceData,  departmentList, locationList } from '../../components/hr-dashboard/data/attendanceData';
import { attendanceColumns } from '../../components/hr-dashboard/attendance/AttendanceTable';

export default function HRAttendance() {
  const [dateFilter, setDateFilter] = useState<'Today' | 'Last 7 days' | 'This Month' | 'Custom'>('Today');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [filteredData, setFilteredData] = useState(attendanceData);

  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");

  const statusChips = ['All', 'Present', 'Absent', 'Late', 'Missing Checkout'].map(s => ({
    label: s,
    value: s,
    active: statusFilter === s,
    onClick: () => setStatusFilter(s),
  }));

  const dateTabs = ['Today', 'Last 7 days', 'This Month', 'Custom'].map(tab => ({
    label: tab,
    active: dateFilter === tab,
    onClick: () => setDateFilter(tab as never),
  }));
    const applyFilters = () => {
    let result = attendanceData;

    if (selectedDepartment !== "All Departments") {
      result = result.filter(r => r.department === selectedDepartment);
    }

    if (selectedLocation !== "All Locations") {
      result = result.filter(r => r.location === selectedLocation);
    }

    setFilteredData(result);
  };

  const finalData = useMemo(() => {
    let result = filteredData;
    if (statusFilter !== 'All') {
      result = result.filter(r => r.status === statusFilter);
    }
    return result;
  }, [filteredData, statusFilter]);

  const missingCount = useMemo(() => {
    return finalData.filter(r => r.status === "Missing Checkout").length;
  }, [finalData]);

  return (
    <div className="space-y-6">
      <AttendanceAlertBanner count={missingCount} />
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Attendance Logs</h2>
          <p className="text-sm text-gray-600">
            {finalData.length} records • {statusFilter !== 'All' ? '1 filter active' : '0 filters active'}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button variant="dark">
            <Edit3 className="w-4 h-4" />
            Bulk Edit
          </Button>
        </div>
      </div>
      <div className="flex gap-2 p-1 rounded-lg w-fit">
        {dateTabs.map(tab => (
          <button
            key={tab.label}
            onClick={tab.onClick}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab.active ? 'bg-black text-white shadow-sm' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="space-y-4 bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <SearchBar
            data={attendanceData}
            searchKeys={['name', 'employeeCode']}
            placeholder="Search by name or employee ID..."
            onFilter={setFilteredData}
            className="flex-1 max-w-full"
          />

          <select
            value={selectedDepartment}
            onChange={(event) => setSelectedDepartment(event.target.value)}
            className="px-8 py-1 bg-gray-50 border border-gray-200 rounded-xl text-sm"
          >
            <option>All Departments</option>
            {departmentList.map((dept) => (
              <option key={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(event) => setSelectedLocation(event.target.value)}
            className="px-8 py-1 bg-gray-50 border border-gray-200 rounded-xl text-sm"
          >
            <option>All Locations</option>
            {locationList.map((loc) => (
              <option key={loc}>{loc}</option>
            ))}
          </select>
          <Button variant="primary" size="sm" onClick={applyFilters}>
              <Save className="w-4 h-4" />

            Save Filter
          </Button>
        </div>

        <FilterChips chips={statusChips} />
      </div>

      <DataTable
        columns={attendanceColumns}
        data={finalData}
        rowKey="id"
      />
    </div>
  );
}
