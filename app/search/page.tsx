"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, ArrowLeft, SlidersHorizontal, ArrowUpDown, RotateCcw } from "lucide-react";
import { BOOKS, CATEGORIES } from "@/lib/books";
import BookCard from "@/components/BookCard";

type SortMode = "featured" | "price-asc" | "price-desc" | "discount" | "rating";

function SearchInner({
  initialCat,
  initialQuery,
}: {
  initialCat: string;
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [binding, setBinding] = useState("All");
  const [language, setLanguage] = useState("All");
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = BOOKS.filter((b) => {
      const matchQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.publisher.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q);
      const matchC = selectedCat === "All" || b.category === selectedCat;
      const matchBind = binding === "All" || b.binding === binding;
      const matchLang = language === "All" || b.language === language;
      const matchPrice = b.price <= maxPrice;
      return matchQ && matchC && matchBind && matchLang && matchPrice;
    });

    if (sortMode === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sortMode === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
    if (sortMode === "discount") return [...filtered].sort((a, b) => b.discount - a.discount);
    if (sortMode === "rating")
      return [...filtered].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    return filtered;
  }, [query, selectedCat, binding, language, maxPrice, sortMode]);

  const resetAll = () => {
    setQuery("");
    setSelectedCat("All");
    setBinding("All");
    setLanguage("All");
    setMaxPrice(2000);
    setSortMode("featured");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <span className="text-zinc-300">·</span>
          <h1 className="text-base sm:text-lg font-bold text-zinc-900 tracking-tight">Catalog</h1>
        </div>
        <span className="text-xs font-semibold text-zinc-500 tabular-nums">
          {results.length} {results.length === 1 ? "edition" : "editions"}
        </span>
      </div>

      {/* Minimized Search, Filter & Sort Controls */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search title, author, publisher..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-zinc-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((s) => !s)}
            aria-label="Toggle catalog filters"
            title="Toggle filters"
            className={`p-2 rounded-xl border transition cursor-pointer shrink-0 ${
              showFilters || binding !== "All" || language !== "All" || maxPrice < 2000
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <div className="relative inline-flex items-center shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 pointer-events-none" />
            <select
              aria-label="Sort results"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="pl-7 pr-2.5 py-2 rounded-xl border border-zinc-200 bg-white text-xs font-semibold text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Low–High</option>
              <option value="price-desc">High–Low</option>
              <option value="discount">Discount</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Compact horizontal discipline strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCat("All")}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              selectedCat === "All"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setSelectedCat(cat.name)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                selectedCat === cat.name
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Collapsible secondary filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white border border-zinc-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="space-y-1.5">
                  <label className="block font-bold text-zinc-600">Binding</label>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "Hardcover", "Paperback"].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setBinding(item)}
                        className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                          binding === item
                            ? "bg-zinc-900 text-white"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-zinc-600">Language</label>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "English", "Arabic-English", "Urdu", "Roman Urdu"].map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setLanguage(lang)}
                        className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                          language === lang
                            ? "bg-zinc-900 text-white"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-bold text-zinc-600">
                    <span>Max Price</span>
                    <span className="tabular-nums text-zinc-900">₹{maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={2000}
                    step={50}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-zinc-900 cursor-pointer"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-12 text-center space-y-4">
          <p className="text-lg font-bold text-zinc-900">No matching books found</p>
          <p className="text-sm text-zinc-500">
            Reset your search filters to explore all {BOOKS.length} curated books.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {results.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "All";
  const initialQuery = searchParams.get("q") || "";
  return (
    <SearchInner
      key={`${initialCat}::${initialQuery}`}
      initialCat={initialCat}
      initialQuery={initialQuery}
    />
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-zinc-500">Loading catalog...</div>}>
      <SearchContent />
    </Suspense>
  );
}
