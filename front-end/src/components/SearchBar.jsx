import { FaSearch } from "react-icons/fa";

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="mb-8 relative max-w-md mx-auto">
      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder="Search destination or location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="
          w-full pl-12 pr-4 py-3
          rounded-xl
          bg-white dark:bg-gray-800
          border border-gray-200 dark:border-gray-700
          focus:ring-2 focus:ring-emerald-500
          outline-none
          text-sm
        "
      />
    </div>
  );
}
