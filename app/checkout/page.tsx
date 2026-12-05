"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck } from "lucide-react";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "Imtiyaz Ahmad",
    mobile: "9419012345",
    pincode: "192101",
    address: "House 22, Mattan Road, Anantnag",
    paymentMethod: "UPI"
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back button */}
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition">
        <ArrowLeft className="w-4 h-4" /> Return to Bookstore Catalog
      </Link>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <h1 className="text-2xl font-black text-slate-900 mb-1">Secure Checkout &amp; Dispatch</h1>
          <p className="text-sm text-slate-600">Complete your order details for lightning-fast India-wide delivery.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Checkout Steps (expanding/closing animation fields) */}
          <div className="md:col-span-2 space-y-6">
            <div className="border border-slate-200 rounded-2xl p-6 space-y-4 transition-all duration-300">
              <h2 className="font-bold text-slate-900 flex items-center justify-between">
                <span>1. Shipping &amp; Contact Details</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </h2>
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
                    <input
                      type="text"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Pincode</label>
                    <input
                      type="text"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Delivery Address</label>
                  <textarea
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-2xl p-6 space-y-4 transition-all duration-300">
              <h2 className="font-bold text-slate-900 flex items-center justify-between">
                <span>2. Payment Method</span>
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              </h2>
              <div className="grid grid-cols-3 gap-3 pt-2">
                {["UPI", "Card", "COD"].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: method })}
                    className={`py-3 px-4 rounded-xl border text-sm font-bold transition ${formData.paymentMethod === method ? "bg-slate-900 text-white border-slate-900" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => alert("Order placed successfully! Thank you for shopping with Alif Laam Meem Bookstore.")}
              className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base transition shadow-lg text-center"
            >
              Place Secure Order
            </button>
          </div>

          {/* Order Summary & Calculation Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 h-fit">
            <h3 className="font-bold text-slate-900 border-b border-slate-200 pb-3">Price Calculation</h3>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal (1 item)</span>
                <span className="font-semibold text-slate-900">₹350</span>
              </div>
              <div className="flex justify-between">
                <span>MRP Discount</span>
                <span className="font-semibold text-emerald-700">-₹200</span>
              </div>
              <div className="flex justify-between">
                <span>Standard Delivery</span>
                <span className="font-semibold text-emerald-700">FREE</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-black text-slate-900">
                <span>Total Amount</span>
                <span>₹350</span>
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 flex items-center gap-2">
              <Truck className="w-4 h-4 shrink-0" />
              <span>Dispatched from Anantnag hub with double wrapping.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
