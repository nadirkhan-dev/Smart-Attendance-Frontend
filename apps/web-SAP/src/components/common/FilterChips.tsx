interface FilterChip {
  label: string;
  value: string;
  active: boolean;
  onClick: () => void;
}

export default function FilterChips({ chips }: { chips: FilterChip[] }) {
  return (
    <div className="flex flex-wrap gap-2 max-w-full overflow-x-auto sm:overflow-visible">
      {chips.map((chip) => (
        <button
          key={chip.value}
          onClick={chip.onClick}
          className={`whitespace-nowrap px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer
          ${chip.active
              ? 'bg-gray-900 text-white shadow-sm'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
