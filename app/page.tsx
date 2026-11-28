import type { Metadata } from "next";
import { RegistrationProvider } from "@/components/RegistrationContext";
import Navbar from "@/components/Navbar";
import PromoCarousel from "@/components/PromoCarousel";
import CategoryGrid from "@/components/CategoryGrid";
import ProductSection from "@/components/ProductSection";
import SellerPromotion from "@/components/SellerPromotion";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { DEMO_PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "UZ Marketplace — Discover. Shop. Sell. Connect.",
  description:
    "Buy, sell products and offer services to the University of Zimbabwe community — all in one convenient online marketplace.",
  keywords: [
    "UZ Marketplace",
    "University of Zimbabwe",
    "University of Zimbabwe students",
    "UZ online marketplace",
    "sell on campus",
    "student marketplace Zimbabwe",
    "UZ student entrepreneur",
  ],
  authors: [{ name: "UZ Marketplace" }],
  creator: "UZ Marketplace",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://uzmarketplace.co.zw/",
    siteName: "UZ Marketplace",
    title: "Discover. Shop. Sell. Connect.",
    description:
      "Discover products, shop from fellow students, find useful services and showcase your own business — all within the University of Zimbabwe community.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Discover. Shop. Sell. Connect.",
    description: "The University of Zimbabwe student marketplace.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  return (
    <RegistrationProvider>
      <ScrollReveal />
      <Navbar />
      <main>
        <PromoCarousel />
        <CategoryGrid />
        <ProductSection
          title="Trending on Campus"
          sectionId="trending"
          products={DEMO_PRODUCTS.slice(0, 8)}
        />
        <ProductSection
          title="Best Deals This Week"
          sectionId="best-deals"
          products={DEMO_PRODUCTS.slice(2, 8)}
        />
        <ProductSection
          title="Recently Added"
          sectionId="recently-added"
          products={DEMO_PRODUCTS.slice(4, 8)}
        />
        <SellerPromotion />
        <TrustSection />
      </main>
      <Footer />
    </RegistrationProvider>
  );
}
