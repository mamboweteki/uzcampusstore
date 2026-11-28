"use client";

import Link from "next/link";
import { TAGLINE, SUPPORT_EMAIL } from "@/lib/constants";
import { Mail, Globe } from "lucide-react";

const SHOP_CATEGORIES = [
  { label: "All Categories", href: "#categories" },
  { label: "Fashion", href: "#categories" },
  { label: "Electronics", href: "#categories" },
  { label: "Food & Snacks", href: "#categories" },
  { label: "Books & Academic Materials", href: "#categories" },
  { label: "Student Essentials", href: "#categories" },
  { label: "Beauty & Personal Care", href: "#categories" },
  { label: "Sports & Fitness", href: "#categories" },
  { label: "Art & Design", href: "#categories" },
];

const SELLER_LINKS = [
  { label: "Start Selling", href: "#seller-promotion" },
  { label: "Seller Dashboard", href: "#seller-dashboard" },
  { label: "Seller Help Center", href: "#seller-help" },
  { label: "Listing Guidelines", href: "#listing-guidelines" },
];

const HELP_LINKS = [
  { label: "Help Center", href: "#help" },
  { label: "Order Tracking", href: "#tracking" },
  { label: "Returns & Refunds", href: "#returns" },
  { label: "Contact Support", href: "#contact" },
  { label: "FAQs", href: "#faqs" },
];

const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Cookie Policy", href: "#cookies" },
  { label: "Safety & Security", href: "#safety" },
];

const SOCIAL_LINKS: { label: string; href: string; icon: string }[] = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "X (Twitter)", href: "#", icon: "x" },
  { label: "WhatsApp", href: "#", icon: "whatsapp" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "TikTok", href: "#", icon: "tiktok" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Top: Logo + tagline */}
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:items-start mb-14">
          <div className="flex items-center gap-2.5 justify-center md:justify-start max-w-md">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-royal-700 text-white shadow-lg shadow-royal-600/30">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              UZ Marketplace
            </span>
          </div>
          <p className="text-sm text-royal-200/80 text-center md:text-start">
            {TAGLINE}
          </p>
        </div>

        {/* Navigation grid */}
        <div className="grid gap-12 lg:grid-cols-4 mb-14">
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-royal-300">
              About
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-royal-100/80 transition-colors hover:text-white">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-royal-100/80 transition-colors hover:text-white">
                  Our Mission
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-royal-100/80 transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-royal-100/80 transition-colors hover:text-white">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-royal-300">
              Shop Categories
            </h3>
            <ul className="space-y-2">
              {SHOP_CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <Link
                    href={cat.href}
                    className="text-sm text-royal-100/80 transition-colors hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-royal-300">
              Become a Seller
            </h3>
            <ul className="space-y-2">
              {SELLER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-royal-100/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-royal-300">
              Help & Support
            </h3>
            <ul className="space-y-2">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-royal-100/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-4 flex items-center gap-2">
                <span className="text-xs font-semibold text-white">Contact:</span>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm text-royal-200/80 transition-colors hover:text-white"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal + Social */}
        <div className="border-t border-navy-800 pt-8 flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-2 text-center sm:text-start">
            <ul className="flex flex-wrap justify-center gap-6 sm:justify-start text-sm text-royal-100/70">
              {LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-xs text-royal-200/50">
              © {new Date().getFullYear()} UZ Marketplace. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-royal-300">
              Follow Us
            </span>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center text-royal-200/80 transition-all hover:bg-royal-500 hover:text-white"
                  aria-label={social.label}
                >
                  <span className="text-xs font-bold">{social.label.charAt(0)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
