import { FaFilter, FaSortAmountDown } from "react-icons/fa";

export default function FilterBar({
  category,
  setCategory,
  sort,
  setSort,
  packages,
}) {
  const categories = [
    "all",
    ...new Set(packages.map((p) => p.category.toLowerCase())),
  ];

  return (
    <div className="mb-10 flex flex-col sm:flex-row gap-4 justify-between items-center">

      {/* CATEGORY */}
      <div className="relative w-full sm:w-56">
        <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="
            w-full appearance-none
            pl-12 pr-4 py-3
            rounded-xl
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            focus:ring-2 focus:ring-emerald-500
            outline-none
            text-sm
            cursor-pointer
          "
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "all" ? "All Categories" : c}
            </option>
          ))}
        </select>
      </div>

      {/* SORT */}
      <div className="relative w-full sm:w-56">
        <FaSortAmountDown className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="
            w-full appearance-none
            pl-12 pr-4 py-3
            rounded-xl
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            focus:ring-2 focus:ring-emerald-500
            outline-none
            text-sm
            cursor-pointer
          "
        >
          <option value="priceLow">Price: Low → High</option>
          <option value="priceHigh">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
}
