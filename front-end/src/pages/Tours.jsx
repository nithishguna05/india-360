import React, { useState, useMemo, useEffect } from "react";
import packages from "../data/packages";
import PackageCard from "../components/PackageCard";
import FilterBar from "../components/FilterBar";
import SearchBar from "../components/SearchBar";
import AOS from "aos";
import "aos/dist/aos.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 6;

export default function Tours() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("priceLow");
  const [query, setQuery] = useState("");

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  // reset page on filter/search/sort
  useEffect(() => {
    setPage(1);
  }, [category, sort, query]);

  const filtered = useMemo(() => {
    let data = [...packages];

    if (category !== "all") {
      data = data.filter(
        (p) => p.category.toLowerCase() === category
      );
    }

    if (query) {
      data = data.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.location.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (sort === "priceLow") data.sort((a, b) => a.price - b.price);
    if (sort === "priceHigh") data.sort((a, b) => b.price - a.price);
    if (sort === "rating") data.sort((a, b) => b.rating - a.rating);

    return data;
  }, [category, sort, query]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const paginatedData = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-6xl mx-auto px-8 py-5">
      <h2 className="text-4xl font-bold text-center mb-12">
        Tours & Packages
      </h2>

      <SearchBar query={query} setQuery={setQuery} />

      <FilterBar
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        packages={packages}
      />

      {/* CARDS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginatedData.map((p, i) => (
          <PackageCard key={p.id} p={p} index={i} />
        ))}
      </div>

      {/* ================= PRO PAGINATION ================= */}
      {totalPages > 1 && (
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-1 bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-full px-2 py-1 shadow-sm">

            {/* PREV */}
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className={`p-2 rounded-full transition
                ${
                  page === 1
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-emerald-500 hover:text-white"
                }
              `}
            >
              <ChevronLeft size={18} />
            </button>

            {/* PAGE NUMBERS */}
            {[...Array(totalPages)].map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`min-w-[36px] h-9 px-3 rounded-full text-sm font-medium transition
                    ${
                      page === pageNum
                        ? "bg-emerald-500 text-white shadow"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }
                  `}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* NEXT */}
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className={`p-2 rounded-full transition
                ${
                  page === totalPages
                    ? "opacity-40 cursor-not-allowed"
                    : "hover:bg-emerald-500 hover:text-white"
                }
              `}
            >
              <ChevronRight size={18} />
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
