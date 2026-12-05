"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { BOOKS, formatINR } from "@/lib/books";
import { useStore } from "@/components/StoreProvider";

export default function WishlistPage() {
  const { hydrated, wishlist, toggleWishlist, addToCart } = useStore();

  const savedBooks = BOOKS.filter((b) => wishlist.includes(b.id));

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-zinc-500">
        Loading saved books...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Catalog</span>
      </Link>

      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight flex items-center gap-2.5">
          <Heart className="w-6 h-6 text-zinc-900 fill-zinc-900" />
          <span>Saved Wishlist</span>
        </h1>
        <span className="text-xs font-semibold text-zinc-500 tabular-nums">
          {savedBooks.length} {savedBooks.length === 1 ? "book" : "books"}
        </span>
      </div>

      {savedBooks.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-zinc-100 mx-auto flex items-center justify-center text-zinc-500">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900">Your wishlist is empty</h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">
            Tap the heart icon on any book cover to save editions you want to read next.
          </p>
          <Link
            href="/search"
            className="inline-block px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold transition"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {savedBooks.map((book) => (
            <article
              key={book.id}
              className="bg-white border border-zinc-200 rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/product-detail?id=${book.id}`}
                  className="block relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-100 mb-3"
                >
                  <Image
                    src={book.coverImage}
                    alt={book.title}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                  {book.category}
                </div>
                <Link href={`/product-detail?id=${book.id}`}>
                  <h3 className="font-bold text-zinc-900 text-sm line-clamp-2 mb-1 hover:underline">
                    {book.title}
                  </h3>
                </Link>
                <p className="text-xs text-zinc-500 mb-2 line-clamp-1">{book.author}</p>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-base font-black text-zinc-900 tabular-nums">
                    {formatINR(book.price)}
                  </span>
                  <span className="text-xs text-zinc-400 line-through tabular-nums">
                    {formatINR(book.mrp)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(book.id, 1);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(book.id)}
                  aria-label="Remove from wishlist"
                  className="p-2.5 rounded-xl border border-zinc-200 text-zinc-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
