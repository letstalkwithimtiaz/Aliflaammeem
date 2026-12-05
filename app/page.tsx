"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  ScrollText,
  Compass,
  Scale,
  Sparkles,
  Languages,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Shuffle,
  ShieldCheck,
  Truck,
  PackageCheck,
} from "lucide-react";
import { BOOKS, CATEGORIES, CategoryMeta, formatINR } from "@/lib/books";
import { useStore } from "@/components/StoreProvider";
import BookCard from "@/components/BookCard";

const CATEGORY_ICONS: Record<CategoryMeta["icon"], React.ComponentType<{ className?: string }>> = {
  BookOpen,
  ScrollText,
  Compass,
  Scale,
  Sparkles,
  Languages,
  Users: BookOpen,
};

interface HeroSlide {
  bookId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    bookId: "bk-001",
    eyebrow: "Featured 2-Book Bundle",
    title: "Disciplining The Soul & Stories From The Quran",
    subtitle:
      "Classic heart purification by Ibn al-Jawzi paired with Imam Ibn Kathir's timeless Qur'anic narratives.",
    priceLabel: "Combo @ ₹350 (MRP ₹550)",
    image: "/assets/aistudio/IMG-20261204-WA0030_2dc95768.jpg",
  },
  {
    bookId: "bk-002",
    eyebrow: "Reader Favorite · Tafsir & Reflection",
    title: "Beyond Recitation: When the Qur'an Becomes Guidance",
    subtitle:
      "Surah background, thematic explanations, and structured reflection spaces for everyday clarity.",
    priceLabel: "Hardcover @ ₹610",
    image: "/assets/aistudio/IMG-20261201-WA0013_b18c2007.jpg",
  },
  {
    bookId: "bk-003",
    eyebrow: "Revised Second Edition",
    title: "The Disease and the Cure (Ad-Da' wad-Dawa')",
    subtitle:
      "Imam Ibn al-Qayyim's enduring masterpiece on spiritual healing, sincerity, and renewal of faith.",
    priceLabel: "Gold-Foil Hardcover @ ₹680",
    image: "/assets/aistudio/IMG-20261202-WA0000_008981e0.jpg",
  },
  {
    bookId: "bk-021",
    eyebrow: "Urdu Bestseller 2-Book Set",
    title: "Jab Zindagi Shuru Hogi & Qasam Us Waqt Ki",
    subtitle:
      "Acclaimed contemporary Urdu works delivered across India with protective double wrapping.",
    priceLabel: "2-Book Set @ ₹650",
    image: "/assets/aistudio/IMG-20261204-WA0005_603df754.jpg",
  },
];

// Deterministic initial mixed order so diverse book covers appear immediately
const INITIAL_SHUFFLED_IDS = [
  "bk-002",
  "bk-001",
  "bk-004",
  "bk-005",
  "bk-021",
  "bk-003",
  "bk-008",
  "bk-010",
  "bk-006",
  "bk-020",
  "bk-011",
  "bk-015",
  "bk-007",
  "bk-023",
  "bk-012",
  "bk-014",
  "bk-018",
  "bk-024",
  "bk-009",
  "bk-013",
  "bk-017",
  "bk-022",
  "bk-016",
  "bk-019",
  "bk-025",
  "bk-026",
  "bk-027",
];

type SortOption = "featured" | "price-asc" | "price-desc" | "discount" | "rating";

export default function HomePage() {
  const router = useRouter();
  const { addToCart, showToast } = useStore();

  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [bindingFilter, setBindingFilter] = useState("All");
  const [languageFilter, setLanguageFilter] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [orderedIds, setOrderedIds] = useState<string[]>(INITIAL_SHUFFLED_IDS);
  const [visibleLimit, setVisibleLimit] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex];

  const handleShuffleDemo = () => {
    setOrderedIds((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
    setSortBy("featured");
    showToast("Catalog covers shuffled");
  };

  const handleHeroBuy = () => {
    addToCart(currentSlide.bookId, 1, true);
    router.push(`/checkout?direct=${encodeURIComponent(currentSlide.bookId)}`);
  };

  const orderedBooks = useMemo(() => {
    const map = new Map(BOOKS.map((b) => [b.id, b]));
    return orderedIds.map((id) => map.get(id)).filter((b): b is (typeof BOOKS)[number] => Boolean(b));
  }, [orderedIds]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = orderedBooks.filter((book) => {
      const matchCat = selectedCategory === "All" || book.category === selectedCategory;
      const matchBind = bindingFilter === "All" || book.binding === bindingFilter;
      const matchLang = languageFilter === "All" || book.language === languageFilter;
      const matchQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.publisher.toLowerCase().includes(q);
      return matchCat && matchBind && matchLang && matchQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "discount") {
      return [...list].sort((a, b) => b.discount - a.discount);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    }
    return list;
  }, [orderedBooks, selectedCategory, bindingFilter, languageFilter, searchQuery, sortBy]);

  const displayedBooks = filteredBooks.slice(0, visibleLimit);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Hero Carousel */}
      <section className="bg-zinc-900 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.bookId + "-copy"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-4"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    {currentSlide.eyebrow}
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-[1.12] text-white">
                    {currentSlide.title}
                  </h1>
                  <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                    {currentSlide.subtitle}
                  </p>
                  <div className="text-sm font-bold text-zinc-100 tabular-nums">
                    {currentSlide.priceLabel}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleHeroBuy}
                  className="px-6 py-3.5 rounded-xl bg-white text-zinc-900 hover:bg-zinc-200 active:scale-[0.98] transition font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Buy Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href={`/product-detail?id=${currentSlide.bookId}`}
                  className="px-5 py-3.5 rounded-xl border border-zinc-700 text-zinc-100 hover:bg-zinc-800 transition font-semibold text-sm"
                >
                  View Details
                </Link>
              </div>

              {/* Carousel Controls */}
              <div className="flex items-center gap-4 pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous featured book"
                    className="w-9 h-9 rounded-full border border-zinc-700 bg-zinc-800/70 hover:bg-zinc-700 flex items-center justify-center text-white transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next featured book"
                    className="w-9 h-9 rounded-full border border-zinc-700 bg-zinc-800/70 hover:bg-zinc-700 flex items-center justify-center text-white transition cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.bookId}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`Show slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === heroIndex ? "w-7 bg-white" : "w-2 bg-zinc-600 hover:bg-zinc-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                href={`/product-detail?id=${currentSlide.bookId}`}
                className="block relative aspect-[4/3] sm:aspect-[5/4] rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-800 shadow-2xl"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.image}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 40vw"
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </AnimatePresence>
              </Link>
            </div>
          </div>

          {/* Grounded Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-zinc-800 text-xs text-zinc-300">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>100% Authentic Publisher Prints — Darussalam, Dar as-Sunnah, Hikmah &amp; IIPH</span>
            </div>
            <div className="flex items-center gap-2.5">
              <PackageCheck className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Double-Wrapped Protective Dispatch from Anantnag, Kashmir</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>Delivery Across India · Free Shipping ₹500+ · COD Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Minimized Catalog, Discipline & Search Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-900">
              {selectedCategory === "All" ? "Book Catalog" : selectedCategory}
            </h2>
            <span className="text-xs text-zinc-500 tabular-nums">
              {displayedBooks.length}/{filteredBooks.length} editions
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <div className="relative flex-1 min-w-[170px] sm:w-56">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-zinc-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
              />
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-label="Toggle filters"
              title="Filters"
              className={`p-2 rounded-xl border transition cursor-pointer ${
                filtersOpen || bindingFilter !== "All" || languageFilter !== "All"
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 pointer-events-none" />
              <select
                aria-label="Sort books"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="pl-7 pr-2.5 py-2 rounded-xl border border-zinc-200 bg-white text-xs font-semibold text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Low–High</option>
                <option value="price-desc">High–Low</option>
                <option value="discount">Discount</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleShuffleDemo}
              aria-label="Shuffle book covers"
              title="Shuffle book covers"
              className="p-2 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Compact Discipline Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setVisibleLimit(12);
            }}
            className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
              selectedCategory === "All"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>All</span>
          </button>

          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.icon] || BookOpen;
            const active = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setVisibleLimit(12);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  active
                    ? "bg-zinc-900 text-white border-zinc-900"
                    : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-white border border-zinc-200 rounded-xl p-3 flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-semibold text-zinc-500">Binding:</span>
                  {["All", "Hardcover", "Paperback"].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBindingFilter(b)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                        bindingFilter === b
                          ? "bg-zinc-900 text-white"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-semibold text-zinc-500">Language:</span>
                  {["All", "English", "Arabic-English", "Urdu", "Roman Urdu"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguageFilter(lang)}
                      className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                        languageFilter === lang
                          ? "bg-zinc-900 text-white"
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                {(selectedCategory !== "All" ||
                  bindingFilter !== "All" ||
                  languageFilter !== "All" ||
                  searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setBindingFilter("All");
                      setLanguageFilter("All");
                      setSearchQuery("");
                    }}
                    className="ml-auto text-xs font-bold text-zinc-900 underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2 columns on mobile, 3 on tablet, 4 on wide desktop */}
        {displayedBooks.length === 0 ? (
          <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-zinc-900">No books matched your filters.</p>
            <p className="text-sm text-zinc-500">
              Try clearing a category or language filter to view all {BOOKS.length} titles.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setBindingFilter("All");
                setLanguageFilter("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer"
            >
              Show All Books
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {displayedBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        {visibleLimit < filteredBooks.length && (
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleLimit(filteredBooks.length)}
              className="px-6 py-3 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-bold text-zinc-900 transition cursor-pointer"
            >
              Load Remaining {filteredBooks.length - visibleLimit} Books
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
