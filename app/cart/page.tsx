"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft, Trash2 } from "lucide-react";

export default function CartPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition">
        <ArrowLeft className="w-4 h-4" /> Continue Shopping
      </Link>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
        <h1 className="text-2xl font-black text-slate-900">Your Shopping Cart</h1>

        <div className="border border-slate-100 rounded-2xl p-4 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="font-bold text-slate-900">The Stories from the Qur&apos;an &amp; Disciplining the Soul</h3>
            <p className="text-xs text-slate-500">Special 2-Book Combo Edition</p>
            <div className="text-sm font-black text-slate-900 mt-2">₹350 <span className="text-xs text-slate-400 line-through font-normal">₹550</span></div>
          </div>
          <button aria-label="Remove item" className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition">
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm text-slate-500">Total Payable:</div>
            <div className="text-2xl font-black text-slate-900">₹350</div>
          </div>
          <Link href="/checkout" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition shadow-md text-center">
            Proceed to Secure Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
