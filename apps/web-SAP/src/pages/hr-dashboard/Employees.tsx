import { useMemo, useState, useEffect } from "react";
import { Download, Filter, UserPlus } from "lucide-react";
import FilterChips from "../../components/common/FilterChips";
import Button from "../../components/common/Button";
import SearchBar from "../../components/common/SearchBar";
import { useHrEmployeesStore } from "../../store/hr-dashboard/hrEmployees.store";
import PaginatedTable from "../../components/common/PaginatedTable";
import { employeeColumns } from "../../components/hr-dashboard/employees/EmployeesTable";
import InviteEmployeeModal from "../../components/hr-dashboard/employees/InviteEmployeeModal";
import { Dropdown } from "../../components/common/Dropdown";
import { HrDashboardEmployeesSkeleton } from "../../components/hr-dashboard/skeletons/HrDashboardSkeletons";

const MONTHS = [
	"All",
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

export default function HREmployees() {
	const { employees, fetchEmployees, loading } = useHrEmployeesStore();

	const [selectedDept, setSelectedDept] = useState("All Departments");
	const [showFilters, setShowFilters] = useState(false);
	const [selectedMonth, setSelectedMonth] = useState("All");
	const [openInvite, setOpenInvite] = useState(false);

	useEffect(() => {
		void fetchEmployees();
	}, [fetchEmployees]);

	const finalFiltered = useMemo(() => {
		return employees.filter((employee) => {
			const deptMatch =
				selectedDept === "All Departments" ||
				employee.department === selectedDept;

			const monthMatch =
				selectedMonth === "All" ||
				new Date(employee.createdAt).getMonth() ===
					MONTHS.indexOf(selectedMonth) - 1;

			return deptMatch && monthMatch;
		});
	}, [employees, selectedDept, selectedMonth]);

	const uniqueDepartments = useMemo(
		() => [
			"All Departments",
			...Array.from(new Set(employees.map((employee) => employee.department))),
		],
		[employees]
	);

	const chips = uniqueDepartments.map((dept) => ({
		label: dept,
		value: dept,
		active: selectedDept === dept,
		onClick: () => setSelectedDept(dept),
	}));

	const handleFilter = () => {};

	if (loading) return <HrDashboardEmployeesSkeleton />;

	return (
		<div className="w-full max-w-[1600px] mx-auto space-y-6 animate-[fadeSlideDown_.25s_ease-out]">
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

				<div className="flex flex-col md:flex-row md:flex-nowrap gap-2 w-full md:w-auto">
					<Button
						variant="dark"
						size="sm"
						className="h-10 w-full md:w-auto whitespace-nowrap"
						onClick={() => setOpenInvite(true)}
					>
						<UserPlus className="w-4 h-4" />
						Invite Employee
					</Button>

					<Button
						variant="secondary"
						size="sm"
						className="h-10 w-full md:w-auto whitespace-nowrap"
					>
						<Download className="w-4 h-4" />
						Export
					</Button>
				</div>
			</div>

			{/* FILTER BAR */}
			<div className="border border-gray-200 rounded-xl bg-white p-4 space-y-3">
				<div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
					<SearchBar
						data={employees}
						searchKeys={["name", "department"]}
						placeholder="Search employees..."
						onFilter={handleFilter}
						className="w-full sm:max-w-sm md:max-w-md"
					/>

					<div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-nowrap sm:items-center">
						<Dropdown
							months={MONTHS}
							selectedMonth={selectedMonth}
							setSelectedMonth={setSelectedMonth}
							className="sm:w-40 md:w-48"
							buttonClassName="h-10"
							displayLabel={(value) => (value === "All" ? "All Months" : value)}
						/>

						{/* <Button
 							variant="secondary"
 							size="sm"
							className="w-full sm:w-48 h-10"
 							onClick={() => setSelectedDept("All Departments")}
 						>
 							All Departments
 						</Button> */}

						<Button
							variant="secondary"
							size="sm"
							className="h-10 w-full sm:w-40 md:w-48"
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
			<div className="w-full min-h-[60vh] rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
				<PaginatedTable
					columns={employeeColumns}
					data={finalFiltered}
					rowKey="id"
					perPage={10}
				/>
			</div>

			{/* INVITE MODAL */}
			<InviteEmployeeModal
				open={openInvite}
				onClose={() => setOpenInvite(false)}
			/>
		</div>
	);
}
