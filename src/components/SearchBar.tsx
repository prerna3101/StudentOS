import { IoSearch } from "react-icons/io5";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search students...",
}: SearchBarProps) => {
  return (
    <div className="relative min-w-[200px] flex-1">
      <IoSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-text-secondary" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search students"
        className="w-full rounded-2xl border border-border bg-surface py-3 pl-11 pr-4 text-sm text-text-primary outline-none transition-all duration-300 placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
};

export default SearchBar;
