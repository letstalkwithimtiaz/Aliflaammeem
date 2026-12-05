"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
  Home,
  BookOpen,
  ShoppingCart,
  ChevronRight,
  CreditCard,
  Smartphone,
  Banknote,
  Landmark,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Truck,
  MessageCircle,
} from "lucide-react";
import {
  CATEGORIES,
  DELIVERY_LABEL,
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
} from "@/lib/books";
import { useStore } from "@/components/StoreProvider";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, cartSummary, wishlist, toast, dismissToast, hydrated } = useStore();

  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [drawerQuery, setDrawerQuery] = useState("");
  const drawerOpen = drawerPath === pathname;
  const setDrawerOpen = (open: boolean) => setDrawerPath(open ? pathname : null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const handleDrawerSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = drawerQuery.trim();
    setDrawerOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  // No active tab highlighted on /checkout per design specification
  const activeMobileTab =
    pathname.startsWith("/checkout")
      ? null
      : pathname === "/"
      ? "home"
      : pathname.startsWith("/search") || pathname.startsWith("/product")
      ? "browse"
      : pathname.startsWith("/wishlist")
      ? "saved"
      : pathname.startsWith("/cart")
      ? "cart"
      : null;

  const mobileTabs = [
    { key: "home", label: "Home", href: "/", icon: Home, badge: 0 },
    { key: "browse", label: "Browse", href: "/search", icon: BookOpen, badge: 0 },
    { key: "saved", label: "Saved", href: "/wishlist", icon: Heart, badge: hydrated ? wishlist.length : 0 },
    { key: "cart", label: "Cart", href: "/cart", icon: ShoppingCart, badge: hydrated ? cartCount : 0 },
  ] as const;

  const floatingWhatsAppUrl =
    hydrated && cartSummary.items.length > 0
      ? buildWhatsAppUrl(
          buildCartWhatsAppMessage({
            items: cartSummary.items,
            subtotal: cartSummary.subtotal,
            shippingFee: cartSummary.shippingFee,
            grandTotal: cartSummary.totalBeforeCod,
          })
        )
      : buildWhatsAppUrl(
          "Assalamu Alaikum! I would like to inquire about or order books from Alif Laam Meem Bookstore."
        );

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between relative">
          {/* Left: Hamburger Menu Button */}
          <div className="flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="p-2.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 active:scale-95 transition flex items-center gap-2 text-zinc-800 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-semibold">Menu</span>
            </button>
            <Link
              href="/search"
              aria-label="Search catalog"
              className={`hidden sm:inline-flex p-2.5 rounded-xl border transition items-center gap-2 ${
                pathname.startsWith("/search") || pathname.startsWith("/product")
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700"
              }`}
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-sm font-medium">Search</span>
            </Link>
          </div>

          {/* Center: Bold Business Name (no account icon above it) */}
          <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-auto">
            <Link href="/" className="inline-block group">
              <span className="block text-lg sm:text-2xl font-black tracking-tight text-zinc-900 uppercase leading-none">
                Alif Laam Meem
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase mt-1">
                Bookstore &amp; Heritage Press
              </span>
            </Link>
          </div>

          {/* Right: Desktop Wishlist & Cart only (hidden on mobile header) */}
          <div className="hidden sm:flex items-center gap-2.5 z-10">
            <Link
              href="/wishlist"
              aria-label="Saved Wishlist"
              className={`p-2.5 rounded-xl border transition relative flex items-center gap-1.5 ${
                pathname.startsWith("/wishlist")
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${
                  pathname.startsWith("/wishlist") ? "fill-white text-white" : ""
                }`}
              />
              {hydrated && wishlist.length > 0 && (
                <span
                  className={`text-xs font-bold tabular-nums ${
                    pathname.startsWith("/wishlist") ? "text-white" : "text-zinc-900"
                  }`}
                >
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className={`py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 active:scale-[0.98] transition text-white flex items-center gap-2 shadow-xs ${
                pathname.startsWith("/cart") ? "ring-2 ring-offset-2 ring-zinc-900" : ""
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-semibold tabular-nums">
                {hydrated ? `${cartCount} · ${formatINR(cartSummary.subtotal)}` : "Cart"}
              </span>
            </Link>
          </div>

          {/* Mobile right spacer to keep centered title balanced */}
          <div className="w-10 sm:hidden" aria-hidden="true" />
        </div>
      </header>

      {/* Slide-out Hamburger Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-[2px]"
            />
            <motion.aside
              key="drawer-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              aria-label="Site Navigation"
              className="fixed inset-y-0 left-0 z-50 w-[86vw] max-w-sm bg-white border-r border-zinc-200 shadow-2xl flex flex-col"
            >
              <div className="px-5 h-16 border-b border-zinc-200 flex items-center justify-between">
                <div>
                  <div className="font-black text-base tracking-tight uppercase text-zinc-900">
                    Alif Laam Meem
                  </div>
                  <div className="text-[11px] text-zinc-500">Curated Islamic Scholarship</div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Drawer Search */}
                <form onSubmit={handleDrawerSearch} className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={drawerQuery}
                    onChange={(e) => setDrawerQuery(e.target.value)}
                    placeholder="Search title, author, ISBN..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white"
                  />
                </form>

                {/* Primary Pages */}
                <div className="space-y-1">
                  <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Storefront
                  </div>
                  {[
                    { label: "Home & Featured", href: "/", icon: Home },
                    { label: "Browse All Books", href: "/search", icon: BookOpen },
                    {
                      label: `Saved Wishlist${hydrated && wishlist.length ? ` (${wishlist.length})` : ""}`,
                      href: "/wishlist",
                      icon: Heart,
                    },
                    {
                      label: `Shopping Cart${hydrated && cartCount ? ` (${cartCount})` : ""}`,
                      href: "/cart",
                      icon: ShoppingCart,
                    },
                    { label: "Secure Checkout", href: "/checkout", icon: ShieldCheck },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                          isActive
                            ? "bg-zinc-900 text-white"
                            : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          {item.label}
                        </span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </Link>
                    );
                  })}
                </div>

                {/* Browse by Discipline */}
                <div className="space-y-1">
                  <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Disciplines
                  </div>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      href={`/search?cat=${encodeURIComponent(cat.name)}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 transition"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-xs text-zinc-400">{cat.subtitle}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="p-4 border-t border-zinc-200 bg-zinc-50 text-xs text-zinc-600 flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-zinc-700 shrink-0" />
                <span>{DELIVERY_LABEL} · Free shipping over ₹500</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pb-24 sm:pb-12">{children}</main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-300 pt-14 pb-24 sm:pb-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="text-white text-base font-bold uppercase tracking-tight mb-3">
              Alif Laam Meem Bookstore
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Publishing and curating authentic classical Islamic scholarship, Qur&apos;anic
              exegesis, Seerah, Hadith, and Urdu heritage titles with double-wrapped pan-India
              dispatch.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">
              Browse &amp; Account
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home Catalog
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-white transition">
                  Filter &amp; Search Books
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition">
                  Secure Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">
              Dispatch &amp; Support
            </h4>
            <p className="text-sm text-zinc-400 mb-1.5">Mattan Road, Anantnag, J&amp;K 192101</p>
            <p className="text-sm text-zinc-400 mb-2">support@aliflaammeem.in</p>
            <div className="inline-flex items-center gap-2 text-xs text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5">
              <Truck className="w-3.5 h-3.5 text-zinc-300" />
              <span>Free Shipping on Orders ₹500+</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">
              Accepted Payments
            </h4>
            <p className="text-xs text-zinc-400 mb-3">
              Encrypted checkout with cards, instant UPI &amp; Cash on Delivery:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-200">
                <CreditCard className="w-4 h-4 text-zinc-300 shrink-0" />
                <span>Visa / MC</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-200">
                <Landmark className="w-4 h-4 text-zinc-300 shrink-0" />
                <span>RuPay</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-200">
                <Smartphone className="w-4 h-4 text-zinc-300 shrink-0" />
                <span>UPI / GPay</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-200">
                <Banknote className="w-4 h-4 text-zinc-300 shrink-0" />
                <span>Cash Delivery</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            &copy; {new Date().getFullYear()} Alif Laam Meem Bookstore. All rights reserved.
          </span>
          <span>Anantnag, Kashmir · India-Wide Tracked Book Delivery</span>
        </div>
      </footer>

      {/* Floating WhatsApp Support / Order Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat or order on WhatsApp"
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs sm:text-sm font-bold shadow-xl transition"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-36 sm:bottom-20 right-4 sm:right-6 z-50 max-w-sm"
          >
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg text-sm font-medium ${
                toast.tone === "error"
                  ? "bg-red-950 text-white border-red-800"
                  : toast.tone === "success"
                  ? "bg-zinc-900 text-white border-zinc-700"
                  : "bg-white text-zinc-900 border-zinc-200"
              }`}
            >
              {toast.tone === "error" ? (
                <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              <span className="flex-1">{toast.message}</span>
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation with Liquid Active Highlight & Circled Icons */}
      <LayoutGroup id="mobile-bottom-nav">
        <nav
          aria-label="Mobile Navigation"
          className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-zinc-200 px-3 pt-1.5 pb-2 flex justify-around items-center shadow-lg"
        >
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeMobileTab === tab.key;
            return (
              <Link
                key={tab.key}
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className="relative flex flex-col items-center px-3 py-1 transition"
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileNavBar"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute -top-1.5 w-8 h-1 rounded-full bg-zinc-900"
                  />
                )}
                <motion.div
                  animate={{ scale: isActive ? 1.06 : 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 ${
                    isActive
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900"
                  }`}
                >
                  <Icon
                    strokeWidth={isActive ? 2.25 : 2}
                    className={`w-5 h-5 ${isActive ? "text-white" : "text-zinc-600"}`}
                  />
                  {tab.badge > 0 && (
                    <span
                      className={`absolute -top-1 -right-1 z-20 min-w-[18px] h-[18px] px-1 rounded-full border-2 text-[10px] font-bold flex items-center justify-center tabular-nums ${
                        isActive
                          ? "bg-emerald-600 border-white text-white"
                          : "bg-zinc-900 border-white text-white"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </motion.div>
                <span
                  className={`text-[10px] mt-1 transition-colors ${
                    isActive ? "font-bold text-zinc-900" : "font-medium text-zinc-500"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </LayoutGroup>
    </div>
  );
}
