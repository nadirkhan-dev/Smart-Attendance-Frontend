import { useState, useRef, useEffect } from "react";
import type { Dispatch, SetStateAction } from "react";
import { ChevronDown } from "lucide-react";

export type DropdownProps<TMonth extends string = string> = {
	months: readonly TMonth[];
	selectedMonth: TMonth;
	setSelectedMonth: Dispatch<SetStateAction<TMonth>>;
	className?: string;
	buttonClassName?: string;
	displayLabel?: (value: TMonth) => string;
};

export function Dropdown<TMonth extends string = string>({
	months,
	selectedMonth,
	setSelectedMonth,
	className,
	buttonClassName,
	displayLabel,
}: DropdownProps<TMonth>) {
	const [open, setOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	// Close dropdown when clicking outside
	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setOpen(false);
			}
		}

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<div
			ref={dropdownRef}
			className={`relative w-full sm:w-48 ${className ?? ""}`}
		>
			{/* Selected value */}
			<button
				onClick={() => setOpen((prev) => !prev)}
				className={`cursor-pointer w-full grid grid-cols-[1fr_auto_1fr] items-center px-4 py-2 rounded-lg bg-gray-200 text-gray-700 shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-primary ${
					buttonClassName ?? ""
				}`}
			>
				<span aria-hidden="true" />
				<span className="min-w-0 truncate justify-self-center">
					{displayLabel ? displayLabel(selectedMonth) : selectedMonth}
				</span>
				<ChevronDown className="w-4 h-4 text-gray-700 justify-self-end" />
			</button>

			{/* Options */}
			{open && (
				<ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
					{months.map((month) => (
						<li
							key={month}
							onClick={() => {
								setSelectedMonth(month);
								setOpen(false);
							}}
							className={`px-4 py-2 cursor-pointer hover:bg-gray-200 ${
								month === selectedMonth ? "bg-primary" : ""
							}`}
						>
							{month}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
