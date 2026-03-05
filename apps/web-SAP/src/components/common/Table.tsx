import type { ReactNode } from "react";

export interface Column<T> {
  key: keyof T | "actions";
  header: string;
  render?: (item: T) => ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
  hideOnMobile?: boolean;
  accessor?: keyof T;
}

export interface TableData {
  id: string | number;
}

interface DataTableProps<T extends TableData> {
  columns: Column<T>[];
  data: T[];
  rowKey: keyof T | ((item: T) => string | number);
  emptyMessage?: string;
}

export default function DataTable<T extends TableData>({
  columns,
  data,
  rowKey,
  emptyMessage = "No records found",
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      {/* ---------- DESKTOP TABLE ---------- */}
      <div className="hidden md:block bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className={`px-6 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider
                      ${col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : "text-left"}
                    `}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {data.map((item) => {
                const keyValue =
                  typeof rowKey === "function" ? rowKey(item) : item[rowKey];

                return (
                  <tr key={String(keyValue)} className="hover:bg-gray-50">
                    {columns.map((col) => (
                      <td
                        key={String(col.key)}
                        className={`px-6 py-4 text-sm
                          ${col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : "text-left"}
                        `}
                      >
                        {col.render
                          ? col.render(item)
                          : (item[col.key as keyof T] as ReactNode)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------- MOBILE CARDS ---------- */}
      <div className="md:hidden space-y-4">
        {data.map((item) => {
          const keyValue =
            typeof rowKey === "function" ? rowKey(item) : item[rowKey];

          return (
            <div
              key={String(keyValue)}
              className="bg-white rounded-xl border border-gray-200 p-4 space-y-2 shadow-sm"
            >
              {columns
                .filter((c) => !c.hideOnMobile)
                .map((col) => (
                  <div
                    key={String(col.key)}
                    className="flex flex-col sm:flex-row justify-between text-sm gap-1 sm:gap-2"
                  >
                    <span className="text-gray-500 font-medium sm:w-1/3">{col.header}</span>
                    <span className="text-gray-900 sm:w-2/3">
                      {col.render
                        ? col.render(item)
                        : (item[col.key as keyof T] as ReactNode)}
                    </span>
                  </div>
                ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
