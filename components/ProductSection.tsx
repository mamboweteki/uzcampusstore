"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { Star, ChevronRight } from "lucide-react";
import { DEMO_PRODUCTS, ProductCardProps } from "@/lib/products";

function ProductCard({ product }: { product: ProductCardProps }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleWishlist = () => setIsWishlisted(!isWishlisted);
  const handleAddToCart = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex-shrink-0 w-[210px] sm:w-[230px] md:w-[250px] rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal-200 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 768px) 100vw, 250px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={product.id === DEMO_PRODUCTS[0].id}
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#B12704] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-20 h-9 w-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-slate-600 shadow-sm transition-all hover:bg-white hover:text-[#123F83]"
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Star
            className={`h-4 w-4 transition-all duration-300 ${
              isWishlisted ? "fill-amber-400 text-amber-400" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-3">
        <p className="text-[10px] font-bold uppercase tracking-wide text-royal-600">
          {product.category}
        </p>
        <h3 className="mt-1 font-display text-base font-bold text-navy-900 leading-tight line-clamp-2">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-1.5">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
          <span className="text-xs font-bold text-slate-800">{product.rating}</span>
          <span className="text-[10px] text-slate-500">({product.ratingsCount})</span>
        </div>

        <div className="mt-2 flex items-baseline gap-1">
          <span className="font-display text-xl font-extrabold text-[#B12704]">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p className="mt-1 text-[10px] font-medium">
          {product.availability === "In Stock"
            ? "In Stock"
            : product.availability === "Limited"
            ? "Limited stock"
            : "Out of Stock"
          }
        </p>
        <p className="text-[10px] text-slate-500">{product.seller}</p>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={added}
            className={`flex-1 items-center justify-center rounded-full py-2 text-xs font-bold transition-all duration-300 active:scale-[0.95] ${
              added
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                : "bg-[#FFA41C] text-white shadow-lg shadow-[#FFA41C]/30 hover:bg-[#fa8f0e] hover:shadow-xl"
            }`}
          >
            {added ? (
              <>
                Added
              </>
            ) : (
              <>
                Add
              </>
            )}
          </button>
          <button
            type="button"
            className="h-9 w-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 transition-all hover:bg-[#F5F7FB] hover:text-[#123F83] hover:border-royal-500"
            aria-label="View product"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: ProductCardProps[];
  sectionId: string;
}

export default function ProductSection({
  title,
  subtitle,
  products,
  sectionId,
}: ProductSectionProps) {
  return (
    <section id={sectionId} className="bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="container-width">
        <div className="flex items-center justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-royal-600">
              Products
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {title}
            </h2>
          </div>
          {subtitle && <p className="text-lg text-slate-600">{subtitle}</p>}
          <Link
            href="#featured"
            className="flex items-center gap-1.5 text-sm font-semibold text-royal-600 hover:text-royal-700 transition-colors"
          >
            See all
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-2 sm:px-4 pb-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Scroll hints for mobile */}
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
    </section>
  );
}
