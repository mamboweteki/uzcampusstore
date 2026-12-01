"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface PromoCard {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  alt: string;
  badge?: string;
}

const PROMO_CARDS: PromoCard[] = [
  {
    id: "discover-student-businesses",
    title: "Discover Student Businesses",
    subtitle: "Unique products from UZ entrepreneurs",
    cta: "Shop now",
    href: "#categories",
    image: "/pictures/Student Exploring UZ Marketplace.png",
    alt: "Students browsing the UZ Marketplace",
    badge: "NEW",
  },
  {
    id: "campus-fashion-lifestyle",
    title: "Campus Fashion & Lifestyle",
    subtitle: "Trendy wear for students, by students",
    cta: "Browse fashion",
    href: "#categories",
    image: "/pictures/pexels-oacthecreator-10604068.jpg",
    alt: "Campus fashion products",
    badge: "TRENDING",
  },
  {
    id: "technology-accessories",
    title: "Technology & Accessories",
    subtitle: "Gadgets, headphones and phone gear",
    cta: "Explore tech",
    href: "#categories",
    image: "/pictures/student-browsing-wireless-headphones-marketplace.png",
    alt: "Technology and accessories",
    badge: "BEST SELLER",
  },
  {
    id: "food-snacks-treats",
    title: "Food, Snacks & Homemade Treats",
    subtitle: "Homemade goodies delivered to your dorm",
    cta: "Order food",
    href: "#categories",
    image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg",
    alt: "Homemade snacks and treats",
    badge: "FRESH",
  },
  {
    id: "special-deals-arrivals",
    title: "Special Deals & New Arrivals",
    subtitle: "Limited-time offers on campus favourites",
    cta: "See deals",
    href: "#categories",
    image: "/pictures/pexels-juliolopez-29502358.jpg",
    alt: "Special deals and new arrivals",
    badge: "SALE",
  },
];

export default function PromoCarousel() {
  return (
    <section id="promo-carousel" className="bg-royal-50 py-16 sm:py-20 border-b border-royal-100">
      <div className="container-width">
        <div className="flex items-center justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-royal-600">
              Promotions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Featured Promotions
            </h2>
          </div>
        </div>

        <div className="relative">
          <div
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-2 sm:px-4 pb-8"
            data-carousel="promo"
          >
            {PROMO_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="flex-shrink-0 w-[340px] sm:w-[380px] md:w-[420px] lg:w-[480px] rounded-2xl border border-royal-100 bg-gradient-to-br from-royal-50 via-white to-sun-50 overflow-hidden shadow-sm transition-all duration-300 group hover:border-royal-300 hover:shadow-xl hover:shadow-royal-600/20"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={card.id === PROMO_CARDS[0].id}
                  />
                  {card.badge ? (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-royal-700 shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-royal-600" />
                      {card.badge}
                    </span>
                  ) : null}
                </div>

                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-navy-900 leading-tight">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {card.subtitle}
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-royal-600 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-white shadow-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-royal-600" />
                      {card.cta}
                    </span>
                    <ArrowRight className="h-4 w-4 text-royal-600" aria-hidden="true" />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Scroll indicator hints */}
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none lg:hidden">
            <div className="h-8 w-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm border border-slate-200">
              <span className="text-[10px] font-bold text-slate-600">‹</span>
            </div>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none lg:hidden">
            <div className="h-8 w-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm border border-slate-200">
              <span className="text-[10px] font-bold text-slate-600">›</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
