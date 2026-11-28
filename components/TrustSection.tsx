"use client";

import { ShieldCheck, Truck, MessageCircle, HandHeart } from "lucide-react";

interface Benefit {
  icon: React.ElementType;
  title: string;
  description: string;
}

const BENEFITS: Benefit[] = [
  {
    icon: HandHeart,
    title: "Student-Owned Businesses",
    description:
      "Discover products and services created by fellow University of Zimbabwe students.",
  },
  {
    icon: Truck,
    title: "Convenient Campus Shopping",
    description:
      "Everything you need is delivered to your doorstep across campus residences.",
  },
  {
    icon: MessageCircle,
    title: "Direct Seller Communication",
    description:
      "Chat directly with student sellers via WhatsApp or phone before you buy.",
  },
  {
    icon: ShieldCheck,
    title: "Support Student Entrepreneurship",
    description:
      "Every purchase helps a UZ student grow their business and gain real-world experience.",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="bg-white py-20 sm:py-24 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 sm:gap-16 lg:grid-cols-4 items-start">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="flex flex-col gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-50 text-royal-600 shadow-sm">
                <benefit.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-navy-900">
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
