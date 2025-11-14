import { useState, useMemo } from 'react';
import { Download, Filter } from 'lucide-react';

import FilterChips from '../../components/common/FilterChips';
import Button from '../../components/common/Button';
import DataTable from '../../components/common/Table';
import { employeeColumns } from '../../components/hr-dashboard/employees/EmployeesTable';
import { employeeData } from '../../components/hr-dashboard/data/employeeData';
import SearchBar from '../../components/common/SearchBar';

export default function HREmployees() {

    const [selectedDept, setSelectedDept] = useState("All Departments");
    const [filteredEmployees, setFilteredEmployees] = useState(employeeData);

    const finalFiltered = useMemo(() => {
        let result = filteredEmployees;

        if (selectedDept !== "All Departments") {
            result = result.filter(emp => emp.department === selectedDept);
        }

        return result;
    }, [filteredEmployees, selectedDept]);
    const uniqueDepartments = ['All Departments', ...Array.from(new Set(employeeData.map(emp => emp.department)))];

    const chips = uniqueDepartments.map((dept) => ({
        label: dept,
        value: dept,
        active: selectedDept === dept,
        onClick: () => setSelectedDept(dept),
    }));


    return (
        <div className="space-y-6">

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">All Employees</h2>
                    <p className="text-sm text-gray-600">
                        {employeeData.length} total employees
                    </p>
                </div>
                <Button variant="dark">
                    <Download className="w-4 h-4" />
                    Export
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between border border-gray-200 rounded-xl bg-white p-4">

                <SearchBar
                    data={employeeData}
                    searchKeys={['name', 'department']}
                    placeholder="Search employees..."
                    onFilter={setFilteredEmployees}
                    className="flex-1 max-w-md"
                />

                <div className="flex gap-2 items-center">
                    <FilterChips chips={chips} />
                    <Button variant="secondary" size="sm">
                        <Filter className="w-4 h-4" />
                        Filter
                    </Button>
                </div>

            </div>

            <DataTable
                columns={employeeColumns}
                data={finalFiltered}
                rowKey="id"
            />

        </div>
    );
}
