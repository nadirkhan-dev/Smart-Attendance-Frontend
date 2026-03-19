export type CsvColumn<T> = {
	header: string;
	value: (row: T) => unknown;
};

function normalizeCellValue(value: unknown) {
	if (value === null || value === undefined) return "";
	if (value instanceof Date) return value.toISOString();

	const text = String(value);
	const trimmed = text.trim();
	if (
		trimmed === "-" ||
		trimmed === "—" ||
		trimmed === "â€”" ||
		trimmed === "Ã¢â‚¬â€"
	) {
		return "";
	}
	return text;
}

function escapeCsvCell(value: unknown) {
	const text = normalizeCellValue(value);
	// Quote everything for consistent Excel/Sheets parsing.
	return `"${text.replaceAll('"', '""')}"`;
}

export function buildCsv<T>(rows: T[], columns: CsvColumn<T>[]) {
	const headerRow = columns.map((c) => escapeCsvCell(c.header)).join(",");
	const dataRows = rows.map((row) =>
		columns.map((c) => escapeCsvCell(c.value(row))).join(",")
	);
	return [headerRow, ...dataRows].join("\n");
}

export function downloadCsv<T>(options: {
	filename: string;
	rows: T[];
	columns: CsvColumn<T>[];
}) {
	const csv = buildCsv(options.rows, options.columns);
	// Add BOM so Excel opens UTF-8 correctly.
	const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);

	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = options.filename.endsWith(".csv")
		? options.filename
		: `${options.filename}.csv`;
	anchor.rel = "noopener";
	anchor.click();

	URL.revokeObjectURL(url);
}
