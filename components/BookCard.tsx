"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingCart, Check, Star } from "lucide-react";
import { Book, formatINR } from "@/lib/books";
import { useStore } from "@/components/StoreProvider";

export default function BookCard({ book }: { book: Book }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const saved = isWishlisted(book.id);

  const handleAdd = () => {
    addToCart(book.id, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleBuyNow = () => {
    addToCart(book.id, 1, true);
    router.push(`/checkout?direct=${encodeURIComponent(book.id)}`);
  };

  return (
    <article className="bg-white border border-zinc-200 rounded-2xl p-3.5 sm:p-5 flex flex-col justify-between hover:border-zinc-300 hover:shadow-sm transition group">
      <div>
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-100 mb-3.5 border border-zinc-100">
          <Link href={`/product-detail?id=${book.id}`} className="block w-full h-full">
            <Image
              src={book.coverImage}
              alt={book.title}
              fill
              sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
              className="object-cover group-hover:scale-[1.03] transition duration-500"
              referrerPolicy="no-referrer"
            />
          </Link>

          <button
            type="button"
            onClick={() => toggleWishlist(book.id)}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-900 active:scale-90 transition cursor-pointer shadow-xs"
          >
            <Heart
              className={`w-4 h-4 ${
                saved ? "fill-zinc-900 text-zinc-900" : "text-zinc-600"
              }`}
            />
          </button>

          {book.discount > 0 && (
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-zinc-900/85 text-white text-[10px] font-bold rounded-md tabular-nums">
              {book.discount}% OFF
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-500 truncate">
            {book.category} · {book.binding}
          </span>
          <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-zinc-700 shrink-0 tabular-nums">
            <Star className="w-3 h-3 fill-zinc-800 text-zinc-800" />
            {book.rating.toFixed(1)}
          </span>
        </div>

        <Link href={`/product-detail?id=${book.id}`} className="block">
          <h3 className="font-bold text-zinc-900 text-sm sm:text-base line-clamp-2 leading-snug mb-1 group-hover:underline decoration-zinc-400 underline-offset-2">
            {book.title}
          </h3>
        </Link>
        <p className="text-xs text-zinc-500 line-clamp-1 mb-3">{book.author}</p>
      </div>

      <div>
        <div className="flex items-baseline gap-1.5 flex-wrap mb-3">
          <span className="text-base sm:text-lg font-black text-zinc-900 tabular-nums">
            {formatINR(book.price)}
          </span>
          <span className="text-xs text-zinc-400 line-through tabular-nums">
            {formatINR(book.mrp)}
          </span>
          <span className="text-[11px] font-bold text-emerald-700 ml-auto tabular-nums">
            Save {formatINR(book.mrp - book.price)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98] ${
              justAdded
                ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="py-2.5 px-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 active:scale-[0.98] text-xs font-bold text-white transition text-center cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}
