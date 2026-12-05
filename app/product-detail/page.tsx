"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { BOOKS } from "@/lib/books";
import { ShieldCheck, Truck, RefreshCw, ArrowLeft, CheckCircle2 } from "lucide-react";

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "bk-001";
  const book = BOOKS.find((b) => b.id === id) || BOOKS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back button */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition">
        <ArrowLeft className="w-4 h-4" /> Back to Bookstore Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs">
        {/* Left: Book Cover Image & Gallery */}
        <div className="space-y-4">
          <div className="relative h-80 sm:h-[480px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm flex items-center justify-center">
            {book.coverImage ? (
              <Image
                src={book.coverImage}
                alt={book.title}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="text-slate-400 font-medium">Cover Specimen</span>
            )}
          </div>
        </div>

        {/* Right: Book Details & Alignment */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                {book.category}
              </span>
              <span className="text-xs text-slate-500 font-medium">ISBN: {book.isbn}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">{book.title}</h1>
            <p className="text-sm sm:text-base text-slate-600 mb-4">{book.subtitle}</p>
            <div className="flex items-center gap-4 text-sm text-slate-700">
              <span className="font-semibold">Author: {book.author}</span>
              <span>•</span>
              <span className="font-semibold">Publisher: {book.publisher}</span>
            </div>
          </div>

          {/* Pricing & Calculation Highlights */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">₹{book.price}</span>
              <span className="text-sm text-slate-400 line-through">MRP ₹{book.mrp}</span>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-lg ml-auto">
                Save ₹{book.mrp - book.price} ({book.discount}% OFF)
              </span>
            </div>
            <p className="text-xs text-slate-600">Inclusive of all taxes. Free shipping across India on orders above ₹500.</p>
          </div>

          {/* Highlights & Specifications */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="font-bold text-slate-900 text-sm">Edition Highlights</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {book.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <Link
              href="/cart"
              className="py-3.5 px-6 rounded-xl border border-slate-300 font-bold text-sm text-slate-700 hover:bg-slate-50 transition text-center"
            >
              Add to Cart
            </Link>
            <Link
              href="/checkout"
              className="py-3.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition text-center shadow-md flex items-center justify-center gap-2"
            >
              Buy Now
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-center">
            <div className="flex flex-col items-center gap-1.5 text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>100% Verified Print</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-slate-600">
              <Truck className="w-5 h-5 text-emerald-700" />
              <span>India-Wide Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-xs text-slate-600">
              <RefreshCw className="w-5 h-5 text-emerald-700" />
              <span>Easy 7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-500">Loading book details...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
