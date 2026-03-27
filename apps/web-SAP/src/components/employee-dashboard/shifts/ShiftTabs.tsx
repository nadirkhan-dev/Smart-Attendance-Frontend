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
		<div className="border-b border-gray-200">
			<nav className="flex gap-1 overflow-x-auto">
				{tabs.map((tab) => (
					<button
						key={tab.id}
						type="button"
						onClick={() => onChange(tab.id)}
						className={`cursor-pointer flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
							activeTab === tab.id
								? "border-black text-black"
								: "border-transparent text-gray-500 hover:text-gray-700"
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
