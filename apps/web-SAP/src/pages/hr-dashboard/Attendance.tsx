import { useState, useMemo, useEffect } from "react";
import { Download, Edit3, Save } from "lucide-react";
import AttendanceAlertBanner from "../../components/hr-dashboard/attendance/AttendanceAlertBanner";
import FilterChips from "../../components/common/FilterChips";
import SearchBar from "../../components/common/SearchBar";
import Button from "../../components/common/Button";
import DataTable from "../../components/common/Table";
import { attendanceColumns } from "../../components/hr-dashboard/attendance/AttendanceTable";
import { useAttendance } from "../../store/hr-dashboard/hrAttendance.store";
import GlobalLoader from "../../components/common/GlobalLoader";

export default function HRAttendance() {
  const { data: allRecords = [], isLoading } = useAttendance();

  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [filteredData, setFilteredData] = useState(allRecords);

  useEffect(() => {
    setFilteredData(allRecords);
  }, [allRecords]);

  const applyFilters = () => {
    let result = allRecords;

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

    if (statusFilter !== "All") {
      result = result.filter(r => r.status === statusFilter);
    }

    return result;
  }, [filteredData, statusFilter]);

  const missingCount = useMemo(
    () => allRecords.filter(r => r.status === "Missing Checkout").length,
    [allRecords]
  );

  if (isLoading) return <GlobalLoader />;

  return (
    <div className="space-y-6">

      <AttendanceAlertBanner count={missingCount} />

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Attendance Logs
          </h2>
          <p className="text-sm text-gray-600">
            {finalData.length} records •{" "}
            {statusFilter !== "All" ? "1 filter active" : "0 filters active"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button variant="secondary" className="w-full sm:w-auto">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button variant="dark" className="w-full sm:w-auto">
            <Edit3 className="w-4 h-4" /> Bulk Edit
          </Button>
        </div>
      </div>

      {/* FILTER CARD */}
      <div className="space-y-4 bg-white border border-gray-200 rounded-xl p-4">

        {/* TOP FILTER ROW */}
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center">

          <SearchBar
            data={allRecords}
            searchKeys={["name", "department", "location", "status"]}
            onFilter={setFilteredData}
            className="w-full lg:max-w-md"
          />

          <select
            value={selectedDepartment}
            onChange={e => setSelectedDepartment(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full lg:w-auto"
          >
            <option>All Departments</option>
            {[...new Set(allRecords.map(r => r.department))].map(d => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={e => setSelectedLocation(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full lg:w-auto"
          >
            <option>All Locations</option>
            {[...new Set(allRecords.map(r => r.location))].map(l => (
              <option key={l}>{l}</option>
            ))}
          </select>

          <Button onClick={applyFilters} className="w-full lg:w-auto">
            <Save className="w-4 h-4" /> Apply
          </Button>
        </div>

        {/* STATUS CHIPS */}
        <FilterChips
          chips={["All", "Present", "Absent", "Late", "Missing Checkout"].map(s => ({
            label: s,
            value: s,
            active: statusFilter === s,
            onClick: () => setStatusFilter(s),
          }))}
        />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <DataTable
          columns={attendanceColumns}
          data={finalData}
          rowKey="id"
        />
      </div>
    </div>
  );
}
