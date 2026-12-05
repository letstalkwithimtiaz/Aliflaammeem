"use client";

import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import { BOOKS } from "@/lib/books";

export default function WishlistPage() {
  const savedBooks = BOOKS.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition">
        <ArrowLeft className="w-4 h-4" /> Back to Catalog
      </Link>

      <div className="space-y-6">
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <Heart className="w-6 h-6 text-red-500 fill-red-500" /> Saved Wishlist ({savedBooks.length})
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {savedBooks.map((book) => (
            <div key={book.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
              <div>
                <h3 className="font-bold text-slate-900 text-sm line-clamp-2 mb-1">{book.title}</h3>
                <p className="text-xs text-slate-500 mb-3">{book.author}</p>
                <div className="text-base font-black text-slate-900">₹{book.price}</div>
              </div>
              <Link href={`/product-detail?id=${book.id}`} className="mt-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold text-center hover:bg-slate-800 transition">
                View Book
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
