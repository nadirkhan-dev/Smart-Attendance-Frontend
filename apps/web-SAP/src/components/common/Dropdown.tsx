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
	const labelFor = (value: TMonth) => (displayLabel ? displayLabel(value) : value);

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
				type="button"
				onClick={() => setOpen((prev) => !prev)}
				onKeyDown={(event) => {
					if (event.key === "Escape") setOpen(false);
				}}
				aria-haspopup="listbox"
				aria-expanded={open}
				className={`cursor-pointer w-full h-10 grid grid-cols-[1fr_auto_1fr] items-center px-4 rounded-full border shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30 transition-colors ${
					open
						? "bg-slate-900 text-white border-slate-900"
						: "bg-white text-slate-900 border-gray-200 hover:bg-gray-50"
				} ${
					buttonClassName ?? ""
				}`}
			>
				<span aria-hidden="true" />
				<span className="min-w-0 truncate justify-self-center">
					{labelFor(selectedMonth)}
				</span>
				<ChevronDown
					className={`w-4 h-4 justify-self-end transition-transform ${
						open ? "text-white/90 rotate-180" : "text-slate-600"
					}`}
				/>
			</button>

			{/* Options */}
			{open && (
				<ul
					role="listbox"
					className="absolute z-30 mt-2 w-full bg-white border border-gray-200 rounded-2xl shadow-xl max-h-60 overflow-auto p-1"
				>
					{months.map((month) => (
						<li
							key={month}
							role="option"
							aria-selected={month === selectedMonth}
							onClick={() => {
								setSelectedMonth(month);
								setOpen(false);
							}}
							className={`px-3 py-2 cursor-pointer rounded-xl text-sm transition-colors ${
								month === selectedMonth
									? "bg-gray-100 text-gray-900 font-semibold"
									: "text-gray-700 hover:bg-gray-100"
							}`}
						>
							{labelFor(month)}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
