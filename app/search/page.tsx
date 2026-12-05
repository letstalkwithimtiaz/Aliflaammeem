"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { BOOKS, CATEGORIES } from "@/lib/books";
import { Search, BookOpen, ArrowLeft } from "lucide-react";

function SearchContent() {
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const results = BOOKS.filter((b) => {
    const matchQ = b.title.toLowerCase().includes(query.toLowerCase()) || b.author.toLowerCase().includes(query.toLowerCase());
    const matchC = selectedCat === "All" || b.category === selectedCat;
    return matchQ && matchC;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <h1 className="text-2xl font-black text-slate-900">Advanced Catalog Search</h1>
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search author, title, topic..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 shadow-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCat("All")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${selectedCat === "All" ? "bg-slate-900 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"}`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCat(cat.name)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${selectedCat === cat.name ? "bg-slate-900 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {results.map((book) => (
            <div key={book.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
              <div>
                <div className="relative h-48 rounded-xl overflow-hidden bg-slate-100 mb-3 flex items-center justify-center">
                  {book.coverImage ? (
                    <Image src={book.coverImage} alt={book.title} fill className="object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <BookOpen className="w-10 h-10 text-slate-400" />
                  )}
                </div>
                <div className="text-[10px] font-bold text-emerald-700 uppercase">{book.category}</div>
                <h3 className="font-bold text-slate-900 text-sm line-clamp-2 mb-1">{book.title}</h3>
                <p className="text-xs text-slate-500 mb-3">{book.author}</p>
              </div>
              <div>
                <div className="text-base font-black text-slate-900 mb-3">₹{book.price} <span className="text-xs text-slate-400 line-through font-normal">₹{book.mrp}</span></div>
                <Link href={`/product-detail?id=${book.id}`} className="block w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold text-center hover:bg-slate-800 transition">
                  View Book Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-500">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
