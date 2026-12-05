"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Truck,
  Smartphone,
  CreditCard,
  Banknote,
  PackageCheck,
  MessageCircle,
} from "lucide-react";
import {
  BOOKS,
  DELIVERY_LABEL,
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
} from "@/lib/books";
import { useStore, OrderRecord } from "@/components/StoreProvider";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const directId = searchParams.get("direct") || undefined;

  const { hydrated, cartSummary, couponCode, placeOrder } = useStore();

  const [openStep, setOpenStep] = useState<1 | 2 | 3>(1);
  const [completedSteps, setCompletedSteps] = useState<{ 1: boolean; 2: boolean }>({
    1: false,
    2: false,
  });
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "Imtiyaz Ahmad",
    mobile: "9419012345",
    email: "reader@aliflaammeem.in",
    city: "Anantnag, Jammu & Kashmir",
    address: "House 22, Mattan Road, Anantnag",
    paymentMethod: "UPI" as "UPI" | "Card" | "COD",
  });

  // Use cart items, or fallback to direct book if cart is empty
  const activeItems = useMemo(() => {
    if (cartSummary.items.length > 0) return cartSummary.items;
    const directBook = directId ? BOOKS.find((b) => b.id === directId) : null;
    return directBook ? [{ book: directBook, qty: 1 }] : [];
  }, [cartSummary.items, directId]);

  const totals = useMemo(() => {
    if (cartSummary.items.length > 0) {
      const codFee = formData.paymentMethod === "COD" ? 30 : 0;
      return {
        mrpTotal: cartSummary.mrpTotal,
        subtotal: cartSummary.subtotal,
        mrpSavings: cartSummary.mrpSavings,
        couponDiscount: cartSummary.couponDiscount,
        shippingFee: cartSummary.shippingFee,
        codFee,
        grandTotal: cartSummary.totalBeforeCod + codFee,
      };
    }
    const mrpTotal = activeItems.reduce((s, i) => s + i.book.mrp * i.qty, 0);
    const subtotal = activeItems.reduce((s, i) => s + i.book.price * i.qty, 0);
    const mrpSavings = Math.max(0, mrpTotal - subtotal);
    const shippingFee = subtotal === 0 || subtotal >= 500 ? 0 : 49;
    const codFee = formData.paymentMethod === "COD" ? 30 : 0;
    return {
      mrpTotal,
      subtotal,
      mrpSavings,
      couponDiscount: 0,
      shippingFee,
      codFee,
      grandTotal: subtotal + shippingFee + codFee,
    };
  }, [cartSummary, activeItems, formData.paymentMethod]);

  const whatsappCheckoutUrl = useMemo(() => {
    const msg = buildCartWhatsAppMessage({
      items: activeItems,
      subtotal: totals.subtotal,
      couponCode,
      couponDiscount: totals.couponDiscount,
      shippingFee: totals.shippingFee,
      codFee: totals.codFee,
      grandTotal: totals.grandTotal,
      customer: {
        name: formData.name.trim(),
        mobile: formData.mobile.trim(),
        city: formData.city.trim(),
        address: formData.address.trim(),
        paymentMethod: formData.paymentMethod,
      },
    });
    return buildWhatsAppUrl(msg);
  }, [activeItems, totals, couponCode, formData]);

  const confirmedWhatsAppUrl = useMemo(() => {
    if (!confirmedOrder) return "";
    const msg = buildCartWhatsAppMessage({
      orderId: confirmedOrder.orderId,
      items: confirmedOrder.items,
      subtotal: confirmedOrder.subtotal,
      couponCode: confirmedOrder.couponCode,
      couponDiscount: confirmedOrder.couponDiscount,
      shippingFee: confirmedOrder.shippingFee,
      codFee: confirmedOrder.codFee,
      grandTotal: confirmedOrder.grandTotal,
      customer: confirmedOrder.customer,
    });
    return buildWhatsAppUrl(msg);
  }, [confirmedOrder]);

  const validateStep1 = () => {
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorText("Please enter your full name.");
      return false;
    }
    if (!/^\d{10}$/.test(formData.mobile.trim())) {
      setErrorText("Enter a valid 10-digit Indian mobile number.");
      return false;
    }
    if (!formData.city.trim() || formData.city.trim().length < 2) {
      setErrorText("Please enter your city and state.");
      return false;
    }
    if (!formData.address.trim() || formData.address.trim().length < 6) {
      setErrorText("Please enter your street, house number, and landmark.");
      return false;
    }
    setErrorText(null);
    return true;
  };

  const handleContinueStep1 = () => {
    if (!validateStep1()) return;
    setCompletedSteps((p) => ({ ...p, 1: true }));
    setOpenStep(2);
  };

  const handleContinueStep2 = () => {
    setErrorText(null);
    setCompletedSteps((p) => ({ ...p, 2: true }));
    setOpenStep(3);
  };

  const handleConfirmOrder = () => {
    if (!validateStep1()) {
      setOpenStep(1);
      return;
    }
    const order = placeOrder(
      {
        name: formData.name.trim(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        city: formData.city.trim(),
        address: formData.address.trim(),
        paymentMethod: formData.paymentMethod,
      },
      directId
    );
    if (order) {
      setConfirmedOrder(order);
    }
  };

  if (!hydrated) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-zinc-500">
        Preparing checkout...
      </div>
    );
  }

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
              <PackageCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Order Confirmed
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 mt-0.5">
                Thank you, {confirmedOrder.customer.name}
              </h1>
              <p className="text-sm text-zinc-600 mt-1">
                Order ID <strong className="text-zinc-900 tabular-nums">{confirmedOrder.orderId}</strong> ·{" "}
                {confirmedOrder.createdAt}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-xs">
            <div>
              <div className="font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Delivery Destination
              </div>
              <div className="font-semibold text-zinc-900">{confirmedOrder.customer.address}</div>
              <div className="text-zinc-600">{confirmedOrder.customer.city}</div>
              <div className="text-zinc-600 mt-1">Mobile: {confirmedOrder.customer.mobile}</div>
            </div>
            <div>
              <div className="font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Payment &amp; Dispatch
              </div>
              <div className="font-semibold text-zinc-900">
                Method: {confirmedOrder.customer.paymentMethod}
              </div>
              <div className="text-zinc-600 mt-0.5">
                Total Paid / Payable:{" "}
                <strong className="text-zinc-900 tabular-nums">
                  {formatINR(confirmedOrder.grandTotal)}
                </strong>
              </div>
              <div className="text-emerald-700 font-semibold mt-1">
                {DELIVERY_LABEL} · Queued at Anantnag dispatch hub
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-zinc-100 pt-4">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Items Included
            </div>
            {confirmedOrder.items.map(({ book, qty }) => (
              <div key={book.id} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0">
                    <Image
                      src={book.coverImage}
                      alt={book.title}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-zinc-900 truncate">{book.title}</div>
                    <div className="text-xs text-zinc-500">Qty: {qty}</div>
                  </div>
                </div>
                <div className="font-bold text-zinc-900 tabular-nums shrink-0">
                  {formatINR(book.price * qty)}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={confirmedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold transition inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Order Receipt on WhatsApp</span>
            </a>
            <Link
              href="/"
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold transition"
            >
              Continue Browsing Books
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Cart</span>
      </Link>

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
          Secure Checkout
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          {DELIVERY_LABEL} · Complete your details below or send your order directly via WhatsApp.
        </p>
      </div>

      {activeItems.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-3xl p-12 text-center space-y-4">
          <h2 className="text-xl font-bold text-zinc-900">No items ready for checkout</h2>
          <p className="text-sm text-zinc-500">
            Add at least one book to your cart before proceeding to checkout.
          </p>
          <Link
            href="/search"
            className="inline-block px-6 py-3 rounded-xl bg-zinc-900 text-white text-sm font-bold"
          >
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Smooth Accordion Steps */}
          <div className="lg:col-span-7 space-y-4">
            {errorText && (
              <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {errorText}
              </div>
            )}

            {/* Step 1: Delivery Address */}
            <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenStep(openStep === 1 ? 2 : 1)}
                className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-zinc-50 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-zinc-900 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                    1
                  </span>
                  <div>
                    <div className="font-bold text-sm sm:text-base text-zinc-900">
                      Shipping &amp; Contact Details
                    </div>
                    {completedSteps[1] && openStep !== 1 && (
                      <div className="text-xs text-zinc-500 truncate max-w-xs sm:max-w-md">
                        {formData.name} · {formData.city}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {completedSteps[1] && <CheckCircle2 className="w-4 h-4 text-emerald-700" />}
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${
                      openStep === 1 ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openStep === 1 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-zinc-100"
                  >
                    <div className="p-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-zinc-700 mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-zinc-700 mb-1">
                            Mobile Number (10 digits)
                          </label>
                          <input
                            type="tel"
                            maxLength={10}
                            value={formData.mobile}
                            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900 tabular-nums"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-zinc-700 mb-1">
                            Email (for tracking updates)
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-zinc-700 mb-1">
                            City &amp; State
                          </label>
                          <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="e.g. Srinagar, J&K"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 mb-1">
                          Full Street Address
                        </label>
                        <textarea
                          rows={2}
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={handleContinueStep1}
                        className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition cursor-pointer"
                      >
                        Continue to Payment Method
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 2: Payment Method */}
            <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenStep(openStep === 2 ? 3 : 2)}
                className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-zinc-50 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-zinc-900 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                    2
                  </span>
                  <div>
                    <div className="font-bold text-sm sm:text-base text-zinc-900">
                      Payment Method
                    </div>
                    {completedSteps[2] && openStep !== 2 && (
                      <div className="text-xs text-zinc-500">
                        Selected: {formData.paymentMethod}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {completedSteps[2] && <CheckCircle2 className="w-4 h-4 text-emerald-700" />}
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${
                      openStep === 2 ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {openStep === 2 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-zinc-100"
                  >
                    <div className="p-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {(
                          [
                            {
                              id: "UPI",
                              label: "UPI / GPay",
                              hint: "Instant · Zero Fee",
                              icon: Smartphone,
                            },
                            {
                              id: "Card",
                              label: "Visa / RuPay / MC",
                              hint: "Encrypted Card Pay",
                              icon: CreditCard,
                            },
                            {
                              id: "COD",
                              label: "Cash on Delivery",
                              hint: "+₹30 handling fee",
                              icon: Banknote,
                            },
                          ] as const
                        ).map((opt) => {
                          const Icon = opt.icon;
                          const active = formData.paymentMethod === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setFormData({ ...formData, paymentMethod: opt.id })}
                              className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                                active
                                  ? "bg-zinc-900 text-white border-zinc-900"
                                  : "bg-zinc-50 text-zinc-800 border-zinc-200 hover:bg-zinc-100"
                              }`}
                            >
                              <Icon className="w-4 h-4 mb-2" />
                              <div className="text-xs font-bold">{opt.label}</div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  active ? "text-zinc-300" : "text-zinc-500"
                                }`}
                              >
                                {opt.hint}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={handleContinueStep2}
                        className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition cursor-pointer"
                      >
                        Review Order
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 3: Order Review & Confirm */}
            <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenStep(3)}
                className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-zinc-50 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-zinc-900 text-white text-xs font-bold flex items-center justify-center tabular-nums">
                    3
                  </span>
                  <div className="font-bold text-sm sm:text-base text-zinc-900">
                    Review Items &amp; Place Order
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-500 transition-transform duration-200 ${
                    openStep === 3 ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openStep === 3 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-zinc-100"
                  >
                    <div className="p-5 space-y-4">
                      <div className="space-y-3">
                        {activeItems.map(({ book, qty }) => (
                          <div
                            key={book.id}
                            className="flex items-center justify-between gap-3 text-sm"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200 shrink-0">
                                <Image
                                  src={book.coverImage}
                                  alt={book.title}
                                  fill
                                  className="object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-zinc-900 truncate">{book.title}</div>
                                <div className="text-xs text-zinc-500">
                                  Qty: {qty} · {book.binding}
                                </div>
                              </div>
                            </div>
                            <span className="font-bold text-zinc-900 tabular-nums shrink-0">
                              {formatINR(book.price * qty)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2.5">
                        <button
                          type="button"
                          onClick={handleConfirmOrder}
                          className="w-full py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 active:scale-[0.99] text-white font-bold text-sm sm:text-base transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <ShieldCheck className="w-5 h-5" />
                          <span>Place Secure Order · {formatINR(totals.grandTotal)}</span>
                        </button>

                        <a
                          href={whatsappCheckoutUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleConfirmOrder}
                          className="w-full py-3.5 rounded-xl border border-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-sm transition flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Complete Checkout via WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Live Price Calculation & Direct WhatsApp Checkout */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 space-y-4 lg:sticky lg:top-28">
            <h2 className="font-bold text-base text-zinc-900 border-b border-zinc-100 pb-3">
              Price Calculation
            </h2>

            <div className="space-y-2.5 text-sm text-zinc-600">
              <div className="flex justify-between">
                <span>
                  Subtotal ({activeItems.reduce((s, i) => s + i.qty, 0)}{" "}
                  {activeItems.reduce((s, i) => s + i.qty, 0) === 1 ? "book" : "books"})
                </span>
                <span className="font-semibold text-zinc-900 tabular-nums">
                  {formatINR(totals.mrpTotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Catalog Savings</span>
                <span className="font-semibold text-emerald-700 tabular-nums">
                  −{formatINR(totals.mrpSavings)}
                </span>
              </div>
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between">
                  <span>Coupon ({couponCode})</span>
                  <span className="font-semibold text-emerald-700 tabular-nums">
                    −{formatINR(totals.couponDiscount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Across India</span>
                <span className="font-semibold text-emerald-700 tabular-nums">
                  {totals.shippingFee === 0 ? "FREE" : formatINR(totals.shippingFee)}
                </span>
              </div>
              {totals.codFee > 0 && (
                <div className="flex justify-between">
                  <span>Cash on Delivery Fee</span>
                  <span className="font-semibold text-zinc-900 tabular-nums">
                    {formatINR(totals.codFee)}
                  </span>
                </div>
              )}

              <div className="border-t border-zinc-200 pt-3 flex justify-between items-baseline text-base font-black text-zinc-900">
                <span>Total Amount</span>
                <span className="text-xl tabular-nums">{formatINR(totals.grandTotal)}</span>
              </div>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-xs text-zinc-700 flex items-center gap-2.5">
              <Truck className="w-4 h-4 shrink-0 text-zinc-800" />
              <span>{DELIVERY_LABEL} · Dispatched from Anantnag with protective wrapping.</span>
            </div>

            {openStep !== 3 && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="w-full py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-sm transition cursor-pointer"
                >
                  Place Order Now · {formatINR(totals.grandTotal)}
                </button>
                <a
                  href={whatsappCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleConfirmOrder}
                  className="w-full py-3 rounded-xl border border-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Checkout via WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-zinc-500">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
