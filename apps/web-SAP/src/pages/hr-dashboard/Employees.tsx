import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Filter } from "lucide-react";

import FilterChips from "../../components/common/FilterChips";
import Button from "../../components/common/Button";
import DataTable from "../../components/common/Table";
import SearchBar from "../../components/common/SearchBar";

import { employeeColumns } from "../../components/hr-dashboard/employees/EmployeesTable";
import { useHrEmployeesStore } from "../../store/hr-dashboard/hrEmployees.store";
import type { Employee } from "../../components/hr-dashboard/types/employeeTypes";
import GlobalLoader from "../../components/common/GlobalLoader";
import { useLoaderStore } from "../../store/ui/loader.store";

export default function HREmployees() {
    const { employees, fetchEmployees } = useHrEmployeesStore();
    const { loading } = useLoaderStore()

    const [selectedDept, setSelectedDept] = useState("All Departments");
    const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchEmployees();
    }, []);

    useEffect(() => {
        setFilteredEmployees(employees);
    }, [employees]);

    const finalFiltered = useMemo(() => {
        if (selectedDept === "All Departments") return filteredEmployees;
        return filteredEmployees.filter((e) => e.department === selectedDept);
    }, [filteredEmployees, selectedDept]);

    const uniqueDepartments = useMemo(
        () => ["All Departments", ...Array.from(new Set(employees.map(e => e.department)))],
        [employees]
    );

    const chips = uniqueDepartments.map((dept) => ({
        label: dept,
        value: dept,
        active: selectedDept === dept,
        onClick: () => {
            setSelectedDept(dept);
            setShowFilters(false);
        },
    }));

    const handleFilter = useCallback((filtered: Employee[]) => {
        setFilteredEmployees(filtered);
    }, []);

    if (loading) return <GlobalLoader />;

    return (
        <div className="space-y-6">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                        All Employees
                    </h2>
                    <p className="text-sm text-gray-600">
                        {employees.length} total employees
                    </p>
                </div>

                <Button variant="dark" className="w-full sm:w-auto">
                    <Download className="w-4 h-4" />
                    Export
                </Button>
            </div>

            {/* FILTER BAR */}
            <div className="border border-gray-200 rounded-xl bg-white p-4 space-y-3">

                {/* TOP ROW */}
                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                    <SearchBar
                        data={employees}
                        searchKeys={["name", "department"]}
                        placeholder="Search employees..."
                        onFilter={handleFilter}
                        className="w-full sm:max-w-md"
                    />


                    <div className="flex gap-2">
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setSelectedDept("All Departments")}
                        >
                            All Departments
                        </Button>

                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setShowFilters((p) => !p)}
                        >
                            <Filter className="w-4 h-4" />
                            Filter
                        </Button>
                    </div>
                </div>

                {showFilters && (
                    <div className="border-t border-gray-200 pt-3">
                        <FilterChips chips={chips} />
                    </div>
                )}
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">
                <DataTable
                    columns={employeeColumns}
                    data={finalFiltered}
                    rowKey="id"
                />
            </div>
        </div>
    );
}
