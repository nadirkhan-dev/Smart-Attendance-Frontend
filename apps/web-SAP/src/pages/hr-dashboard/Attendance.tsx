import { useState, useMemo, useEffect, useRef } from "react";
import { Download, Edit3, Save } from "lucide-react";
import toast from "react-hot-toast";
import AttendanceAlertBanner from "../../components/hr-dashboard/attendance/AttendanceAlertBanner";
import FilterChips from "../../components/common/FilterChips";
import SearchBar from "../../components/common/SearchBar";
import Button from "../../components/common/Button";
import { attendanceColumns } from "../../components/hr-dashboard/attendance/AttendanceTable";
import { useAttendance } from "../../store/hr-dashboard/hrAttendance.store";
import type { AttendanceRecord } from "../../components/hr-dashboard/types/attendanceTypes";
import PaginatedTable from "../../components/common/PaginatedTable";
import BulkEditModal from "../../components/hr-dashboard/attendance/BulkEditModal";
import type { Column } from "../../components/common/Table";
import { Dropdown } from "../../components/common/Dropdown";
import { HrDashboardAttendanceSkeleton } from "../../components/hr-dashboard/skeletons/HrDashboardSkeletons";
import { downloadCsv } from "../../utils/csv";

export default function HRAttendance() {
	const { data: allRecords = [], isLoading, isFetching } = useAttendance();

	const [statusFilter, setStatusFilter] = useState<
		AttendanceRecord["status"] | "All"
	>("All");
	const [selectedDepartment, setSelectedDepartment] =
		useState("All Departments");
	const [selectedLocation, setSelectedLocation] = useState("All Locations");
	const [filteredData, setFilteredData] = useState<AttendanceRecord[]>([]);
	const [searchQuery, setSearchQuery] = useState("");
	const [hasManualFilter, setHasManualFilter] = useState(false);
	const [selectedRows, setSelectedRows] = useState<string[]>([]);
	const [bulkEditVisible, setBulkEditVisible] = useState(false);
	const [isExporting, setIsExporting] = useState(false);
	const [isApplying, setIsApplying] = useState(false);
	const exportResetTimerRef = useRef<number | null>(null);
	const applyResetTimerRef = useRef<number | null>(null);

	const effectiveFilteredData = useMemo(() => {
		if (!hasManualFilter && searchQuery.trim().length === 0) return allRecords;
		return filteredData;
	}, [allRecords, filteredData, hasManualFilter, searchQuery]);

	useEffect(() => {
		return () => {
			if (exportResetTimerRef.current !== null) {
				window.clearTimeout(exportResetTimerRef.current);
			}
			if (applyResetTimerRef.current !== null) {
				window.clearTimeout(applyResetTimerRef.current);
			}
		};
	}, []);

	// Filter application
	const applyFilters = () => {
		if (isApplying) return;
		setIsApplying(true);
		setHasManualFilter(true);

		let result = allRecords;
		if (selectedDepartment !== "All Departments")
			result = result.filter((r) => r.department === selectedDepartment);
		if (selectedLocation !== "All Locations")
			result = result.filter((r) => r.location === selectedLocation);
		setFilteredData(result);

		applyResetTimerRef.current = window.setTimeout(() => {
			setIsApplying(false);
		}, 250);
	};

	// Filter by status
	const finalData = useMemo(
		() =>
			statusFilter === "All"
				? effectiveFilteredData
				: effectiveFilteredData.filter((r) => r.status === statusFilter),
		[effectiveFilteredData, statusFilter]
	);

	const departmentOptions = useMemo(
		() => [
			"All Departments",
			...Array.from(
				new Set(
					allRecords
						.map((r) => r.department)
						.filter((d): d is string => Boolean(d))
				)
			),
		],
		[allRecords]
	);

	const locationOptions = useMemo(
		() => [
			"All Locations",
			...Array.from(
				new Set(
					allRecords
						.map((r) => r.location)
						.filter((l): l is string => Boolean(l))
				)
			),
		],
		[allRecords]
	);

	// Missing checkouts count
	const missingCount = useMemo(
		() => allRecords.filter((r) => r.status === "Missing Checkout").length,
		[allRecords]
	);

	// Columns with checkbox selection
	const columns = useMemo(() => {
		const selectColumn = {
			key: "id" as keyof AttendanceRecord,
			header: "",
			hideHeaderOnMobile: true,
			hideOnMobile: true,
			width: "50px",
			render: (item: AttendanceRecord) => (
				<input
					type="checkbox"
					checked={selectedRows.includes(item.id)}
					onClick={(event) => event.stopPropagation()}
					onChange={() =>
						setSelectedRows((previous) =>
							previous.includes(item.id)
								? previous.filter((rowId) => rowId !== item.id)
								: [...previous, item.id]
						)
					}
				/>
			),
		};

		return [selectColumn, ...attendanceColumns] as Column<AttendanceRecord>[];
	}, [selectedRows]);

	const handleExport = () => {
		if (isExporting) return;

		const rowsToExport =
			selectedRows.length > 0
				? allRecords.filter((r) => selectedRows.includes(r.id))
				: finalData;

		if (rowsToExport.length === 0) {
			toast(
				selectedRows.length > 0
					? "No selected records to export"
					: "No records to export"
			);
			return;
		}

		setIsExporting(true);

		window.setTimeout(() => {
			try {
				const date = new Date().toISOString().slice(0, 10);
				downloadCsv({
					filename: `attendance-${date}.csv`,
					rows: rowsToExport,
					columns: [
						{ header: "Employee", value: (r) => r.name },
						{ header: "Department", value: (r) => r.department },
						{ header: "Check In", value: (r) => r.checkIn ?? "" },
						{ header: "Check Out", value: (r) => r.checkOut ?? "" },
						{ header: "Duration", value: (r) => r.duration ?? "" },
						{ header: "Location", value: (r) => r.location },
						{ header: "Status", value: (r) => r.status },
					],
				});
			} finally {
				exportResetTimerRef.current = window.setTimeout(() => {
					setIsExporting(false);
				}, 400);
			}
		}, 0);
	};

	if (isLoading || (isFetching && allRecords.length === 0))
		return <HrDashboardAttendanceSkeleton />;

	return (
		<div className="w-full mx-auto space-y-6">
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
					<Button
						variant="secondary"
						className="w-full sm:w-auto"
						onClick={handleExport}
						disabled={
							isExporting ||
							(selectedRows.length === 0 && finalData.length === 0)
						}
					>
						<Download className="w-4 h-4 mr-1" />
						{isExporting
							? "Exporting..."
							: selectedRows.length > 0
								? `Export Selected (${selectedRows.length})`
								: "Export"}
					</Button>
					<Button
						variant="dark"
						className="w-full sm:w-auto"
						onClick={() => setBulkEditVisible(true)}
						disabled={selectedRows.length === 0}
					>
						<Edit3 className="w-4 h-4 mr-1" /> Bulk Edit
					</Button>
				</div>
			</div>

			{/* FILTER CARD */}
			<div className="space-y-4 bg-white border border-gray-200 rounded-xl p-4">
				<div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap gap-3 md:items-center">
					<SearchBar
						data={allRecords}
						searchKeys={["name", "department", "location", "status"]}
						onFilter={(next) => {
							setFilteredData(next);
						}}
						onQueryChange={(q) => {
							setSearchQuery(q);
							setHasManualFilter((previous) => previous || q.trim().length > 0);
						}}
						className="w-full lg:max-w-md"
					/>

					<Dropdown
						months={departmentOptions}
						selectedMonth={selectedDepartment}
						setSelectedMonth={setSelectedDepartment}
						buttonClassName="h-10"
					/>

					<Dropdown
						months={locationOptions}
						selectedMonth={selectedLocation}
						setSelectedMonth={setSelectedLocation}
						buttonClassName="h-10"
					/>

					<Button
						size="sm"
						onClick={applyFilters}
						className="h-10 w-full sm:w-48 lg:w-auto"
						disabled={isApplying}
					>
						<Save className="w-4 h-4 mr-1" />{" "}
						{isApplying ? "Applying..." : "Apply"}
					</Button>
				</div>

				<FilterChips
					chips={["All", "Present", "Absent", "Late", "Missing Checkout"].map(
						(s) => ({
							label: s,
							value: s,
							active: statusFilter === s,
							onClick: () =>
								setStatusFilter(s as AttendanceRecord["status"] | "All"),
						})
					)}
				/>
			</div>

			{/* TABLE */}
			<PaginatedTable
				columns={columns}
				data={finalData}
				rowKey="id"
				tableContainerClassName="rounded-xl shadow bg-white border border-gray-200 overflow-hidden"
			/>

			{/* BULK EDIT MODAL */}
			<BulkEditModal
				visible={bulkEditVisible}
				onClose={() => setBulkEditVisible(false)}
				selectedUserIds={selectedRows}
			/>
		</div>
	);
}
