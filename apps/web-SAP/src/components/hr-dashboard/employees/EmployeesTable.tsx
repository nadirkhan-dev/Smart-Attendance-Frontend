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
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-xs font-medium text-gray-600">
            {item.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
        </div>
        <span className="font-medium text-gray-900">{item.name}</span>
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
    render: (item) => <span className="text-gray-700">{item.role}</span>,
  },
  {
    key: "status",
    header: "Status",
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
    render: (item) => <EmployeeActions employee={item} />, // <-- fixed
  },
];
