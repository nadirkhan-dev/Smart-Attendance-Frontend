interface FilterChip {
  label: string;
  value: string;
  active: boolean;
  onClick: () => void;
}

export default function FilterChips({ chips }: { chips: FilterChip[] }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {chips.map((chip) => (
        <button
          key={chip.value}
          onClick={chip.onClick}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
            chip.active
              ? 'bg-gray-900 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}