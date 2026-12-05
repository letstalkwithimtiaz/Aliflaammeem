import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Search, ShoppingBag, Heart, Menu, Home, BookOpen, Compass, ShoppingCart, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Alif Laam Meem Bookstore — Islamic & Classical Literature",
  description: "Authentic Islamic books, Tafsir, Hadith, Seerah, Fiqh, and Kashmiri editions delivered across India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased">
        {/* Top Header */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            {/* Left / Dropdown menu */}
            <div className="flex items-center gap-3">
              <div className="relative group">
                <button aria-label="Menu" className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition flex items-center gap-2 text-slate-700">
                  <Menu className="w-5 h-5" />
                  <span className="hidden md:inline text-sm font-medium">Browse</span>
                </button>
                <div className="absolute left-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                  <Link href="/" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">All Bookstore Catalog</Link>
                  <Link href="/search?cat=Tafsir" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">Tafsir &amp; Quranic Sciences</Link>
                  <Link href="/search?cat=Hadith" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">Hadith Collections</Link>
                  <Link href="/search?cat=Seerah" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">Seerah &amp; History</Link>
                  <Link href="/search?cat=Fiqh" className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">Fiqh &amp; Jurisprudence</Link>
                </div>
              </div>
            </div>

            {/* Centre: Top Business Name with Bold Effect */}
            <div className="absolute left-1/2 -translate-x-1/2 text-center">
              <Link href="/" className="inline-block">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 uppercase">
                  Alif Laam Meem
                </span>
                <span className="block text-xs font-semibold tracking-widest text-emerald-700 uppercase">
                  BookStore &amp; Heritage Press
                </span>
              </Link>
            </div>

            {/* Right: Cart & Wishlist (hidden on mobile header as requested) */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-3">
                <Link href="/wishlist" aria-label="Wishlist" className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition relative text-slate-700">
                  <Heart className="w-5 h-5" />
                </Link>
                <Link href="/cart" aria-label="Cart" className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 transition text-white flex items-center gap-2 px-4 shadow-sm">
                  <ShoppingBag className="w-4 h-4" />
                  <span className="text-sm font-bold">₹0</span>
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 pb-24 sm:pb-12">{children}</main>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Alif Laam Meem Bookstore</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Dedicated to publishing and distributing authentic classical Islamic literature, Qur&apos;anic commentaries, and heritage texts across India with archival bindings.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/" className="hover:text-white transition">Home Catalog</Link></li>
                <li><Link href="/cart" className="hover:text-white transition">Shopping Cart</Link></li>
                <li><Link href="/wishlist" className="hover:text-white transition">Saved Wishlist</Link></li>
                <li><Link href="/checkout" className="hover:text-white transition">Secure Checkout</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Support &amp; Dispatch</h4>
              <p className="text-sm text-slate-400 mb-2">Mattan Road, Anantnag, J&amp;K 192101</p>
              <p className="text-sm text-slate-400 mb-2">Email: support@aliflaammeem.in</p>
              <p className="text-sm text-emerald-400 font-medium">Home Delivery Available Across India</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Secure Payment Options</h4>
              <p className="text-sm text-slate-400 mb-4">We accept all major secure payment methods:</p>
              {/* Real card soft icons representation */}
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-xs font-bold rounded text-slate-200">VISA</span>
                <span className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-xs font-bold rounded text-slate-200">Mastercard</span>
                <span className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-xs font-bold rounded text-slate-200">RuPay</span>
                <span className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-xs font-bold rounded text-slate-200">UPI / GPay</span>
                <span className="px-2.5 py-1 bg-slate-800 border border-slate-700 text-xs font-bold rounded text-slate-200">Cash on Delivery</span>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Alif Laam Meem Bookstore. All rights reserved. Built for lightning-fast scholarly performance.
          </div>
        </footer>

        {/* Bottom Mobile Navigation with Wave / Liquid Animation & Circled Icons */}
        <nav aria-label="Mobile Navigation" className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-6 py-2.5 flex justify-around items-center shadow-xl">
          <Link href="/" className="flex flex-col items-center text-slate-700 hover:text-emerald-700 transition group">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition duration-300 shadow-xs">
              <Home className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium mt-1">Home</span>
          </Link>
          <Link href="/search" className="flex flex-col items-center text-slate-700 hover:text-emerald-700 transition group">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition duration-300 shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium mt-1">Browse</span>
          </Link>
          <Link href="/wishlist" className="flex flex-col items-center text-slate-700 hover:text-emerald-700 transition group">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition duration-300 shadow-xs">
              <Heart className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium mt-1">Saved</span>
          </Link>
          <Link href="/cart" className="flex flex-col items-center text-slate-700 hover:text-emerald-700 transition group">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-700 transition duration-300 shadow-xs">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-medium mt-1">Cart</span>
          </Link>
        </nav>
      </body>
    </html>
  );
}
