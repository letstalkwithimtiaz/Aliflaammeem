"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Star,
  BookOpen,
} from "lucide-react";
import { BOOKS, Book, DELIVERY_LABEL, formatINR } from "@/lib/books";
import { useStore } from "@/components/StoreProvider";
import BookCard from "@/components/BookCard";

function ProductDetailInner({ book }: { book: Book }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const images = book.gallery && book.gallery.length > 0 ? book.gallery : [book.coverImage];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const saved = isWishlisted(book.id);

  const relatedBooks = BOOKS.filter(
    (b) => b.id !== book.id && b.category === book.category
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(book.id, qty);
  };

  const handleBuyNow = () => {
    addToCart(book.id, qty, true);
    router.push(`/checkout?direct=${encodeURIComponent(book.id)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Bookstore Catalog</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start bg-white border border-zinc-200 rounded-3xl p-5 sm:p-10 shadow-xs">
        {/* Left: Cover Photography & Thumbnail Selector */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200">
            <Image
              src={images[activeImageIdx] || book.coverImage}
              alt={book.title}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-3">
              {images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  className={`relative w-20 h-24 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                    activeImageIdx === i ? "border-zinc-900" : "border-zinc-200 opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${book.title} view ${i + 1}`}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Structured Book Metadata & Purchase Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
              <Link href={`/search?cat=${encodeURIComponent(book.category)}`} className="hover:text-zinc-900">
                {book.category}
              </Link>
              <span>·</span>
              <span>{book.edition}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-zinc-800">
                <Star className="w-3.5 h-3.5 fill-zinc-800 text-zinc-800" />
                {book.rating.toFixed(1)} ({book.reviewCount} reviews)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 leading-tight">
              {book.title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600">{book.subtitle}</p>
            {book.arabicTitle && (
              <p className="text-base font-medium text-zinc-500">{book.arabicTitle}</p>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-700 pt-1">
              <span>
                <strong className="font-semibold text-zinc-900">Author:</strong> {book.author}
              </span>
              <span>
                <strong className="font-semibold text-zinc-900">Publisher:</strong> {book.publisher}
              </span>
            </div>
          </div>

          {/* Unboxed Pricing */}
          <div className="space-y-1.5 border-t border-zinc-100 pt-4">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl font-black text-zinc-900 tabular-nums">
                {formatINR(book.price)}
              </span>
              <span className="text-sm text-zinc-400 line-through tabular-nums">
                MRP {formatINR(book.mrp)}
              </span>
              <span className="text-xs font-bold text-emerald-700 tabular-nums">
                Save {formatINR(book.mrp - book.price)} ({book.discount}% OFF)
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              Inclusive of all taxes · {book.stock} copies in stock · Free shipping on orders ₹500+.
            </p>
          </div>

          {/* Description & Edition Highlights */}
          <div className="space-y-3 border-t border-zinc-100 pt-5">
            <p className="text-sm text-zinc-700 leading-relaxed">{book.description}</p>
            <h2 className="font-bold text-zinc-900 text-sm pt-1">Edition Highlights</h2>
            <ul className="space-y-2 text-sm text-zinc-600">
              {book.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-zinc-100">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Quantity
              </span>
              <div className="inline-flex items-center border border-zinc-300 rounded-xl bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-zinc-700 hover:bg-zinc-100 rounded-l-xl cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(book.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2.5 text-zinc-700 hover:bg-zinc-100 rounded-r-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(book.id)}
                className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-xs font-bold text-zinc-800 transition cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${saved ? "fill-zinc-900 text-zinc-900" : ""}`} />
                <span>{saved ? "Saved" : "Save"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="py-3.5 px-6 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 font-bold text-sm text-zinc-900 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart · {formatINR(book.price * qty)}</span>
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="py-3.5 px-6 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm transition text-center shadow-sm cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Delivery Across India */}
          <div className="flex items-center gap-2.5 text-xs text-zinc-700 pt-1">
            <Truck className="w-4 h-4 text-zinc-800 shrink-0" />
            <span>
              <strong className="text-zinc-900">{DELIVERY_LABEL}</strong> · Dispatched from
              Anantnag, Kashmir · Cash on Delivery available
            </span>
          </div>

          {/* Book Specifications Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
            {[
              { label: "Language", value: book.language },
              { label: "Binding", value: book.binding },
              { label: "Pages", value: `${book.pages} pages` },
              { label: "ISBN", value: book.isbn },
              { label: "Dimensions", value: book.dimensions },
              { label: "Translator", value: book.translator },
            ].map((spec) => (
              <div key={spec.label} className="p-3 rounded-xl bg-zinc-50 border border-zinc-200">
                <div className="text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
                  {spec.label}
                </div>
                <div className="font-bold text-zinc-900 mt-0.5 truncate">{spec.value}</div>
              </div>
            ))}
          </div>

          {/* Trust Row */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-100 text-center">
            <div className="flex flex-col items-center gap-1.5 text-xs text-zinc-600">
              <ShieldCheck className="w-5 h-5 text-zinc-800" />
              <span>Verified Print</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-zinc-600">
              <Truck className="w-5 h-5 text-zinc-800" />
              <span>Pan-India Courier</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-zinc-600">
              <RefreshCw className="w-5 h-5 text-zinc-800" />
              <span>7-Day Replacement</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-zinc-700" />
              <span>More in {book.category}</span>
            </h2>
            <Link
              href={`/search?cat=${encodeURIComponent(book.category)}`}
              className="text-xs font-bold text-zinc-700 hover:text-zinc-900 underline"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedBooks.map((item) => (
              <BookCard key={item.id} book={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "bk-001";
  const book = BOOKS.find((b) => b.id === id) || BOOKS[0];
  return <ProductDetailInner key={book.id} book={book} />;
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-zinc-500">Loading book details...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
