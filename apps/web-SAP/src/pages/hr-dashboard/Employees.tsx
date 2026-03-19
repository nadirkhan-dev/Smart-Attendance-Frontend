import { useMemo, useRef, useState, useEffect } from "react";
import { Download, Filter, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import FilterChips from "../../components/common/FilterChips";
import Button from "../../components/common/Button";
import SearchBar from "../../components/common/SearchBar";
import { useHrEmployeesStore } from "../../store/hr-dashboard/hrEmployees.store";
import PaginatedTable from "../../components/common/PaginatedTable";
import { employeeColumns } from "../../components/hr-dashboard/employees/EmployeesTable";
import InviteEmployeeModal from "../../components/hr-dashboard/employees/InviteEmployeeModal";
import { Dropdown } from "../../components/common/Dropdown";
import { HrDashboardEmployeesSkeleton } from "../../components/hr-dashboard/skeletons/HrDashboardSkeletons";
import { downloadCsv } from "../../utils/csv";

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
	const [isExporting, setIsExporting] = useState(false);
	const exportResetTimerRef = useRef<number | null>(null);

	useEffect(() => {
		void fetchEmployees();
	}, [fetchEmployees]);

	useEffect(() => {
		return () => {
			if (exportResetTimerRef.current !== null) {
				window.clearTimeout(exportResetTimerRef.current);
			}
		};
	}, []);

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

	const handleExport = () => {
		if (isExporting) return;
		if (finalFiltered.length === 0) {
			toast("No employees to export");
			return;
		}

		setIsExporting(true);

		window.setTimeout(() => {
			try {
				const date = new Date().toISOString().slice(0, 10);
				downloadCsv({
					filename: `employees-${date}.csv`,
					rows: finalFiltered,
					columns: [
						{ header: "Name", value: (e) => e.name },
						{ header: "Email", value: (e) => e.email },
						{ header: "Department", value: (e) => e.department },
						{ header: "Role", value: (e) => e.role },
						{
							header: "Status",
							value: (e) => (e.status === "ACTIVE" ? "Active" : "Inactive"),
						},
						{
							header: "Created At",
							value: (e) =>
								e.createdAt ? new Date(e.createdAt).toLocaleString() : "",
						},
					],
				});
			} finally {
				exportResetTimerRef.current = window.setTimeout(() => {
					setIsExporting(false);
				}, 400);
			}
		}, 0);
	};

	const handleFilter = () => {};

	if (loading) return <HrDashboardEmployeesSkeleton />;

	return (
		<div className="w-full max-w-[1600px] mx-auto space-y-6">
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
						onClick={handleExport}
						disabled={isExporting || finalFiltered.length === 0}
					>
						<Download className="w-4 h-4" />
						{isExporting ? "Exporting..." : "Export"}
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
			<div className="w-full rounded-xl shadow bg-white border border-gray-200 overflow-hidden">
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
