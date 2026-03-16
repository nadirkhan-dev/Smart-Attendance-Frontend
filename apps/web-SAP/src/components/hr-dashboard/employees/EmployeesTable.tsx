import type { Column } from "../../common/Table";
import type { Employee } from "../types/employeeTypes";
import EmployeeActions from "./EmployeeActions"; // <-- new component

const statusConfig = {
	ACTIVE: { label: "Active", color: "bg-green-100 text-green-700" },
	INACTIVE: { label: "Inactive", color: "bg-gray-100 text-gray-600" },
};

export const employeeColumns: Column<Employee>[] = [
	{
		key: "name",
		header: "Employee",
		render: (item) => (
			<div className="flex items-center justify-between gap-3">
				<div className="flex min-w-0 items-center gap-3">
					<div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
						<span className="text-xs font-medium text-gray-600">
							{item.name
								.split(" ")
								.map((n) => n[0])
								.join("")}
						</span>
					</div>
					<span className="min-w-0 truncate font-medium text-gray-900">
						{item.name}
					</span>
				</div>

				{/* Mobile only: move 3-dots actions next to employee */}
				<div className="md:hidden shrink-0">
					<EmployeeActions employee={item} />
				</div>
			</div>
		),
	},
	{
		key: "email",
		header: "Email",
		render: (item) => <span className="text-gray-700">{item.email}</span>,
	},
	{
		key: "department",
		header: "Department",
		render: (item) => <span className="text-gray-700">{item.department}</span>,
	},
	{
		key: "role",
		header: "Role",
		hideHeaderOnMobile: true,
		render: (item) => {
			const status = item.status ?? "INACTIVE";
			const cfg = statusConfig[status as keyof typeof statusConfig];

			return (
				<>
					<div className="md:hidden grid grid-cols-2 gap-x-8 gap-y-1">
						<div className="">
							<span className="inline-flex items-center rounded-full  px-3 py-1 text-xs font-semibold text-slate-500  whitespace-nowrap">
								Role
							</span>
						</div>
						<div className="justify-self-end">
							<span className="inline-flex items-center rounded-full  px-3 py-1 text-xs font-semibold text-slate-500  whitespace-nowrap ">
								Status
							</span>
						</div>
						<div className="min-w-0">
							<span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 whitespace-nowrap">
								{item.role}
							</span>
						</div>
						<div className="min-w-0 justify-self-end">
							<span
								className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap ${cfg.color}`}
							>
								{cfg.label}
							</span>
						</div>
					</div>
					<span className="hidden md:inline text-gray-700">{item.role}</span>
				</>
			);
		},
	},
	{
		key: "status",
		header: "Status",
		hideOnMobile: true,
		render: (item) => {
			const status = item.status ?? "INACTIVE";
			const cfg = statusConfig[status as keyof typeof statusConfig];
			return (
				<span
					className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${cfg.color}`}
				>
					{cfg.label}
				</span>
			);
		},
	},
	{
		key: "actions",
		header: "",
		hideOnMobile: true,
		render: (item) => <EmployeeActions employee={item} />, // <-- fixed
	},
];
