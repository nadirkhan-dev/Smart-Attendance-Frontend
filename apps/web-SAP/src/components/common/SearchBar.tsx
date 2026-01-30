import { useEffect, useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps<T> {
  data: T[];
  searchKeys: (keyof T)[];
  placeholder?: string;
  className?: string;
  onFilter: (filtered: T[]) => void;
  formatSearchValue?: (query: string, item: T) => string;
}

export default function SearchBar<T>({
  data,
  searchKeys,
  placeholder = "Search...",
  className = "",
  onFilter,
  formatSearchValue,
}: SearchBarProps<T>) {
  const [query, setQuery] = useState("");

  // 🔁 Re-run filter when data changes (like after fetch)
  useEffect(() => {
    if (!query) {
      onFilter(data);
    } else {
      runFilter(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const runFilter = (value: string) => {
    const q = value.toLowerCase().trim();

    if (!q) {
      onFilter(data);
      return;
    }

    const filtered = data.filter((item) =>
      searchKeys.some((key) => {
        const itemValue = item[key];
        if (itemValue == null) return false;

        if (formatSearchValue) {
          return formatSearchValue(value, item)
            .toLowerCase()
            .includes(q);
        }

        return String(itemValue).toLowerCase().includes(q);
      })
    );

    onFilter(filtered);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    runFilter(value);
  };

  return (
    <div className={`relative w-full max-w-full sm:max-w-[400px] ${className}`}>
      <Search
        className="
          absolute left-3 top-1/2 -translate-y-1/2
          w-4 h-4 sm:w-5 sm:h-5
          text-gray-400
        "
      />

      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="
          w-full
          pl-9 sm:pl-10
          pr-3 sm:pr-4
          py-2.5 sm:py-3
          text-sm
          bg-gray-50
          border border-gray-200
          rounded-xl
          focus:outline-none
          focus:ring-2 focus:ring-primary
          transition-all
        "
      />
    </div>
  );
}
