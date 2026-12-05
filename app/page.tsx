"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { BOOKS, CATEGORIES, Book } from "@/lib/books";
import { BookOpen, Scroll, ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const heroSlides = [
    {
      title: "2 Books @ ₹350 Only",
      subtitle: "Dar As-Sunnah Classic Collection & Stories from the Quran",
      image: "/assets/aistudio/IMG-20261204-WA0030_2dc95768.jpg",
      tag: "Limited Time Combo Deal"
    },
    {
      title: "Beyond Recitation & Guidance",
      subtitle: "When the Qur'an Stops Being Just Words and Starts Becoming Guidance",
      image: "/assets/aistudio/IMG-20261201-WA0013_b18c2007.jpg",
      tag: "Best Seller"
    },
    {
      title: "The Disease and the Cure",
      subtitle: "Masterpiece of Spiritual Psychology by Imām Ibn Al-Qayyim",
      image: "/assets/aistudio/IMG-20261202-WA0000_008981e0.jpg",
      tag: "Revised Second Edition"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const filteredBooks = BOOKS.filter((book) => {
    const matchesCat = selectedCategory === "All" || book.category === selectedCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-12">
      {/* Hero Carousel */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/25 text-emerald-300 text-xs font-semibold tracking-wide uppercase border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" /> {heroSlides[heroIndex].tag}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {heroSlides[heroIndex].title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {heroSlides[heroIndex].subtitle}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/checkout" className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 transition font-bold text-sm shadow-lg flex items-center gap-2 text-white">
                Buy Now @ Special Price <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800 flex items-center justify-center">
            <Image
              src={heroSlides[heroIndex].image}
              alt={heroSlides[heroIndex].title}
              fill
              className="object-cover transition duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Browse by Discipline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Browse by Discipline</h2>
          <p className="text-sm text-slate-600 mt-1">Explore authentic literature categorized by traditional scholarly branches</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`p-5 rounded-2xl border transition text-center flex flex-col items-center gap-3 ${selectedCategory === "All" ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"}`}
          >
            <BookOpen className="w-6 h-6" />
            <span className="text-sm font-semibold">All Catalog</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`p-5 rounded-2xl border transition text-center flex flex-col items-center gap-3 ${selectedCategory === cat.name ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"}`}
            >
              <Scroll className="w-6 h-6" />
              <span className="text-sm font-semibold">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Product Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Featured &amp; New Arrivals</h2>
            <p className="text-sm text-slate-600">Showing {filteredBooks.length} certified editions with home delivery across India</p>
          </div>
          <input
            type="text"
            placeholder="Search by book title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 w-full sm:w-80"
          />
        </div>

        {/* Product Cards Grid: 2 columns on mobile, responsive design */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredBooks.map((book) => (
            <div key={book.id} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-xs hover:shadow-md transition">
              <div>
                <div className="relative h-48 sm:h-60 rounded-xl overflow-hidden bg-slate-100 mb-4 border border-slate-100 flex items-center justify-center">
                  {book.coverImage ? (
                    <Image
                      src={book.coverImage}
                      alt={book.title}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <BookOpen className="w-12 h-12 text-slate-400" />
                  )}
                  <span className="absolute top-2 right-2 px-2.5 py-1 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold rounded-lg">
                    {book.discount}% OFF
                  </span>
                </div>
                <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wide mb-1">{book.category}</div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base line-clamp-2 mb-1">{book.title}</h3>
                <p className="text-xs text-slate-500 mb-3">{book.author}</p>
              </div>

              <div>
                {/* Highlighted Pricing & Calculation Box */}
                <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-black text-slate-900">₹{book.price}</span>
                    <span className="text-xs text-slate-400 line-through">₹{book.mrp}</span>
                    <span className="text-xs font-bold text-emerald-700 ml-auto">Save ₹{book.mrp - book.price}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/product-detail?id=${book.id}`}
                    className="w-full py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition text-center"
                  >
                    View Details
                  </Link>
                  <Link
                    href="/checkout"
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition text-center shadow-xs flex items-center justify-center gap-1"
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
