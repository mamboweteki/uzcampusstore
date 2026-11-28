"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SellerPromotion() {
  return (
    <section
      id="seller-promotion"
      className="relative overflow-hidden bg-[#F5F7FB] py-24 sm:py-28 border-b border-slate-200"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src="/pictures/pexels-oacthecreator-10604068.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F7FB]/90 via-[#F5F7FB]/70 to-[#F5F7FB]/50" />
        <div className="absolute -top-16 -left-16 h-96 w-96 rounded-full bg-royal-400/20 blur-3xl animate-float-y" />
        <div
          className="absolute -bottom-32 -right-16 h-[28rem] w-[28rem] rounded-full bg-sun-300/20 blur-3xl animate-float-y"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-royal-600">
            Sell on UZ Marketplace
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Your Business Deserves a Place on Campus.
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed sm:text-xl">
            Turn your ideas into income. Create your own student shop, showcase
            your products and connect with customers across the University of
            Zimbabwe.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:items-center">
            <a
              href="#register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123F83] px-9 py-4 text-lg font-bold text-white shadow-xl shadow-[#123F83]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2f63] hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F83] active:scale-[0.98]"
            >
              Start Selling
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#123F83] bg-white px-9 py-4 text-lg font-bold text-[#123F83] shadow-lg shadow-[#123F83]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#123F83]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123F83] active:scale-[0.98]"
            >
              Learn How It Works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
