import type { ReactNode } from "react";
import type { ShiftsTabId } from "../types/shifts.types";

export type ShiftTabConfig = {
	id: ShiftsTabId;
	label: string;
	icon: ReactNode;
};

type ShiftTabsProps = {
	tabs: ShiftTabConfig[];
	activeTab: ShiftsTabId;
	onChange: (tab: ShiftsTabId) => void;
};

export default function ShiftTabs({
	tabs,
	activeTab,
	onChange,
}: ShiftTabsProps) {
	return (
		<div className="border-b-0 sm:border-b border-gray-200">
			<nav className="grid grid-cols-1 gap-2 sm:flex sm:gap-1 sm:overflow-x-auto">
				{tabs.map((tab) => (
					<button
						key={tab.id}
						type="button"
						onClick={() => onChange(tab.id)}
						className={`cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors sm:w-auto sm:justify-start sm:rounded-none sm:border-x-0 sm:border-t-0 sm:px-4 sm:py-3 sm:whitespace-nowrap sm:border-b-2 ${
							activeTab === tab.id
								? "border-black bg-gray-900 text-white sm:bg-transparent sm:text-black"
								: "border-gray-200 bg-white text-gray-500 hover:text-gray-700 sm:border-transparent sm:bg-transparent"
						}`}
					>
						{tab.icon}
						{tab.label}
					</button>
				))}
			</nav>
		</div>
	);
}
