import { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';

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
  const [query, setQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!query.trim()) return data;

    const q = query.toLowerCase().trim();

    return data.filter((item) => {
      return searchKeys.some((key) => {
        const value = item[key];
        if (value == null) return false;

        const searchString = String(value).toLowerCase();

        if (formatSearchValue) {
          const formatted = formatSearchValue(query, item);
          if (formatted.toLowerCase().includes(q)) return true;
        }

        return searchString.includes(q);
      });
    });
  }, [data, searchKeys, query, formatSearchValue]);

  useEffect(() => {
    onFilter(filteredData);
  }, [filteredData, onFilter]);

  return (
    <div className={`relative max-w-[400px] w-full ${className}`}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
      />
    </div>
  );
}