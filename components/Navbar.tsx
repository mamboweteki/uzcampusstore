"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ShoppingCart,
  Heart,
  User,
  Search,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { MARKETPLACE_NAME, TAGLINE } from "@/lib/constants";

const SECONDARY_NAV = [
  { label: "All Categories", href: "#categories" },
  { label: "Fashion", href: "#categories" },
  { label: "Electronics", href: "#categories" },
  { label: "Food & Snacks", href: "#categories" },
  { label: "Books & Academic Materials", href: "#categories" },
  { label: "Student Essentials", href: "#categories" },
  { label: "Beauty & Personal Care", href: "#categories" },
  { label: "Sell on UZ Store", href: "#seller-promotion" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    window.location.href = `/marketplace/explore?q=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/70 bg-white/90 backdrop-blur-md shadow-sm"
          : "border-slate-200 bg-white"
      }`}
    >
      {/* Top bar */}
      <div className="bg-[#F5F7FB] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-2.5 text-xs font-medium">
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="h-4 w-4 text-royal-600" aria-hidden="true" />
              <span>Deliver to Zimbabwe</span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-slate-500">
              <span>Free delivery on orders over $25</span>
              <span className="border-r border-slate-300 pr-4" />
              <span>Student discounts available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2"
              aria-label={`${MARKETPLACE_NAME} home`}
            >
              <span className="bg-gradient-to-r from-navy-900 via-royal-800 to-royal-600 bg-clip-text font-display text-xl font-bold tracking-wide text-transparent sm:text-2xl">
                UZ Marketplace
              </span>
            </Link>

            {/* Search bar */}
            <form
              onSubmit={handleSearch}
              className="hidden sm:flex items-center w-full max-w-md"
            >
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search products, sellers, categories & services"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm focus:border-royal-500 focus:ring-2 focus:ring-royal-500/20 outline-none transition-all"
                />
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link
                href="/signin"
                className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-all hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F83]"
                aria-label="Account"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>Account</span>
              </Link>
              <button
                type="button"
                className="relative hidden sm:flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 transition-all hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F83]"
                aria-label="Wishlist"
              >
                <Heart className="h-4 w-4 text-slate-600" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="relative hidden sm:flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 transition-all hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F83]"
                aria-label={`Shopping cart (${cartCount} items)`}
              >
                <div className="relative">
                  <ShoppingCart className="h-4 w-4 text-slate-600" aria-hidden="true" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#B12704] text-[10px] font-bold text-white flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
              </button>
              <button
                type="button"
                className="bg-[#123F83] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#123F83]/30 transition-all hover:bg-[#0d2f63] hover:shadow-xl active:scale-[0.98] lg:hidden"
                aria-label="Sell on UZ Store"
              >
                Sell
              </button>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-navy-900 transition-colors hover:bg-slate-100 sm:hidden"
                onClick={() => setIsOpen((v) => !v)}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary nav */}
      <div className={`bg-white border-b border-slate-200 transition-all duration-300 ${
        scrolled ? "-translate-y-full opacity-0" : ""
      }`}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="overflow-x-auto pb-3 no-scrollbar">
            <div className="flex gap-6 min-w-max">
              {SECONDARY_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#123F83] hover:border-royal-500 border-b-2 border-transparent pb-2"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen ? (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-6 pb-8 pt-4 shadow-xl lg:hidden"
        >
          <div className="flex items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="bg-gradient-to-r from-navy-900 via-royal-800 to-royal-600 bg-clip-text font-display text-lg font-bold tracking-wide text-transparent">
                UZ Marketplace
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-600 hover:text-[#123F83]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {SECONDARY_NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#123F83]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-3">
            <Link
              href="/signin"
              className="block rounded-xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#123F83]"
            >
              <div className="flex items-center justify-between">
                <span>Account / Sign in</span>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </div>
            </Link>
            <button
              type="button"
              className="w-full rounded-full bg-[#123F83] px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-[#123F83]/30 transition-all hover:bg-[#0d2f63] hover:shadow-2xl active:scale-[0.98]"
            >
              Sell on UZ Store
            </button>
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">{TAGLINE}</p>
        </div>
      ) : null}
    </header>
  );
}
