import { useMemo, useState, useEffect } from "react";
import { Download, Filter, UserPlus } from "lucide-react";
import FilterChips from "../../components/common/FilterChips";
import Button from "../../components/common/Button";
import SearchBar from "../../components/common/SearchBar";
import { useHrEmployeesStore } from "../../store/hr-dashboard/hrEmployees.store";
import GlobalLoader from "../../components/common/GlobalLoader";
import { useLoaderStore } from "../../store/ui/loader.store";
import PaginatedTable from "../../components/common/PaginatedTable";
import { employeeColumns } from "../../components/hr-dashboard/employees/EmployeesTable";
import InviteEmployeeModal from "../../components/hr-dashboard/employees/InviteEmployeeModal";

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
	const { employees, fetchEmployees } = useHrEmployeesStore();
	const { loading } = useLoaderStore();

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

	if (loading) return <GlobalLoader />;

	return (
		<div className="w-full min-h-screen bg-gray-50 p-6 flex flex-col gap-6">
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

				<div className="flex gap-2 flex-wrap">
					<Button
						variant="dark"
						className="w-full sm:w-auto"
						onClick={() => setOpenInvite(true)}
					>
						<UserPlus className="w-4 h-4" />
						Invite Employee
					</Button>

					<Button variant="secondary" className="w-full sm:w-auto">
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
						className="w-full sm:max-w-md"
					/>

					<div className="flex gap-2 flex-wrap">
						<select
							value={selectedMonth}
							onChange={(event) => setSelectedMonth(event.target.value)}
							className=" bg-gray-200 border border-gray-300 rounded-lg px-3 py-2 text-sm"
						>
							{MONTHS.map((month) => (
								<option key={month} value={month}>
									{month}
								</option>
							))}
						</select>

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
			<div className="w-full flex-1 min-h-0 rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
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
