"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

interface Subcategory {
  id: string;
  name: string;
  image: string;
  alt: string;
}

interface CategoryItem {
  name: string;
  subcategories: Subcategory[];
}

const SUBCATEGORY_IMAGES: Record<string, Subcategory[]> = {
  "Clothing & Fashion": [
    { id: "mens", name: "Men's Fashion", image: "/pictures/pexels-oacthecreator-10604068.jpg", alt: "Men's fashion" },
    { id: "womens", name: "Women's Fashion", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Women's fashion" },
    { id: "shoes", name: "Shoes", image: "/pictures/pexels-juliolopez-29502358.jpg", alt: "Shoes and footwear" },
    { id: "bags", name: "Bags & Accessories", image: "/pictures/hero-students.jpg", alt: "Bags and accessories" },
  ],
  "Electronics & Accessories": [
    { id: "smartphones", name: "Smartphones", image: "/pictures/student-browsing-wireless-headphones-marketplace.png", alt: "Smartphones" },
    { id: "laptops", name: "Laptops", image: "/pictures/pexels-oacthecreator-10604068.jpg", alt: "Laptops" },
    { id: "phone-accessories", name: "Phone Accessories", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Phone accessories" },
    { id: "gadgets", name: "Gadgets", image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg", alt: "Tech gadgets" },
  ],
  "Food & Snacks": [
    { id: "homemade", name: "Homemade Food", image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg", alt: "Homemade food" },
    { id: "snacks", name: "Snacks", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Snacks" },
    { id: "drinks", name: "Drinks", image: "/pictures/pexels-juliolopez-29502358.jpg", alt: "Drinks" },
    { id: "baked", name: "Baked Goods", image: "/pictures/hero-students.jpg", alt: "Baked goods" },
  ],
  "Books & Academic Materials": [
    { id: "textbooks", name: "Textbooks", image: "/pictures/pexels-oacthecreator-10604068.jpg", alt: "Textbooks" },
    { id: "study-notes", name: "Study Notes", image: "/pictures/student-browsing-wireless-headphones-marketplace.png", alt: "Study notes" },
    { id: "stationery", name: "Stationery", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Stationery" },
    { id: "academic", name: "Academic Resources", image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg", alt: "Academic resources" },
  ],
  "Beauty & Personal Care": [
    { id: "skincare", name: "Skincare", image: "/pictures/pexels-juliolopez-29502358.jpg", alt: "Skincare" },
    { id: "hair", name: "Hair Products", image: "/pictures/hero-students.jpg", alt: "Hair products" },
    { id: "cosmetics", name: "Cosmetics", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Cosmetics" },
    { id: "personal-care", name: "Personal Care", image: "/pictures/pexels-oacthecreator-10604068.jpg", alt: "Personal care" },
  ],
  "Student Essentials": [
    { id: "dorm", name: "Dorm Essentials", image: "/pictures/hero-students.jpg", alt: "Dorm essentials" },
    { id: "supplies", name: "School Supplies", image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg", alt: "School supplies" },
    { id: "bags", name: "Bags", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Bags" },
    { id: "everyday", name: "Everyday Essentials", image: "/pictures/pexels-juliolopez-29502358.jpg", alt: "Everyday essentials" },
  ],
  "Sports & Fitness": [
    { id: "sportswear", name: "Sportswear", image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg", alt: "Sportswear" },
    { id: "fitness", name: "Fitness Equipment", image: "/pictures/pexels-oacthecreator-10604068.jpg", alt: "Fitness equipment" },
    { id: "sports-accessories", name: "Sports Accessories", image: "/pictures/student-browsing-wireless-headphones-marketplace.png", alt: "Sports accessories" },
    { id: "outdoor", name: "Outdoor Gear", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Outdoor gear" },
  ],
  "Art & Design": [
    { id: "artwork", name: "Artwork", image: "/pictures/pexels-juliolopez-29502358.jpg", alt: "Artwork" },
    { id: "crafts", name: "Handmade Crafts", image: "/pictures/pexels-oacthecreator-10604068.jpg", alt: "Handmade crafts" },
    { id: "prints", name: "Prints", image: "/pictures/hero-students.jpg", alt: "Prints" },
    { id: "creative", name: "Creative Services", image: "/pictures/Student Exploring UZ Marketplace.png", alt: "Creative services" },
  ],
};

const CATEGORIES: CategoryItem[] = PRODUCT_CATEGORIES.map((cat) => ({
  name: cat.name,
  subcategories: SUBCATEGORY_IMAGES[cat.name] || [],
}));

export default function CategoryGrid() {
  return (
    <section id="categories" className="bg-[#F5F7FB] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-royal-600">
            Shop by Category
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Everything for Campus Life
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Browse thousands of products and services from student sellers across
            the University of Zimbabwe.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ category }: { category: CategoryItem }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:border-royal-200 hover:shadow-lg hover:shadow-royal-600/10">
      <div className="grid grid-cols-2 gap-3">
        {category.subcategories.map((sub) => (
          <Link
            key={sub.id}
            href="#featured"
            className="relative aspect-square overflow-hidden rounded-xl bg-slate-100"
          >
            <Image
              src={sub.image}
              alt={sub.alt}
              fill
              sizes="120px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={sub.id === category.subcategories[0]?.id}
            />
            <span className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/90 backdrop-blur text-[10px] font-bold uppercase tracking-wide text-navy-900 shadow-sm border border-white/60">
              {sub.name}
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-5">
        <h3 className="font-display text-lg font-bold text-navy-900 leading-tight">
          {category.name}
        </h3>
        <div className="mt-3 flex items-center gap-2 text-sm">
          <Link
            href="#featured"
            className="font-semibold text-royal-600 hover:text-royal-700 transition-colors"
          >
            View More
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-royal-600" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
