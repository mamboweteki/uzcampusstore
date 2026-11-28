export interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  ratingsCount: number;
  seller: string;
  availability: "In Stock" | "Limited" | "Out of Stock";
  image: string;
  alt: string;
  badge?: string;
}

export const DEMO_PRODUCTS: ProductCardProps[] = [
  {
    id: "p1",
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 38.0,
    rating: 4.7,
    ratingsCount: 1284,
    seller: "Nyasha Mutasa",
    availability: "In Stock",
    image: "/pictures/student-browsing-wireless-headphones-marketplace.png",
    alt: "Wireless Bluetooth headphones",
    badge: "-22%",
  },
  {
    id: "p2",
    name: "UZ Edition Campus Hoodie",
    category: "Clothing",
    price: 18.5,
    rating: 4.9,
    ratingsCount: 356,
    seller: "Sindiso Moyo",
    availability: "In Stock",
    image: "/pictures/Student Exploring UZ Marketplace.png",
    alt: "UZ campus hoodie",
    badge: "Limited",
  },
  {
    id: "p3",
    name: "Homemade ZimBites Snack Pack",
    category: "Food",
    price: 6.75,
    rating: 4.6,
    ratingsCount: 89,
    seller: "Chipo Dube",
    availability: "In Stock",
    image: "/pictures/pexels-safari-consoler-3290243-20240506.jpg",
    alt: "Homemade snack pack",
    badge: "Fresh",
  },
  {
    id: "p4",
    name: "A-Level Mathematics Notes Bundle",
    category: "Books",
    price: 9.5,
    rating: 4.8,
    ratingsCount: 145,
    seller: "Farai Chikwanha",
    availability: "In Stock",
    image: "/pictures/pexels-oacthecreator-10604068.jpg",
    alt: "Mathematics notes bundle",
    badge: "Best seller",
  },
  {
    id: "p5",
    name: "Vintage Denim Jacket",
    category: "Clothing",
    price: 24.99,
    rating: 4.8,
    ratingsCount: 214,
    seller: "Tapiwa Moyo",
    availability: "In Stock",
    image: "/pictures/hero-students.jpg",
    alt: "Vintage denim jacket",
    badge: "Deal",
  },
  {
    id: "p6",
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 45.99,
    rating: 4.5,
    ratingsCount: 167,
    seller: "Tariro Ncube",
    availability: "In Stock",
    image: "/pictures/pexels-juliolopez-29502358.jpg",
    alt: "Portable bluetooth speaker",
    badge: "-22%",
  },
  {
    id: "p7",
    name: "Campus Backpack",
    category: "Essentials",
    price: 32.0,
    rating: 4.4,
    ratingsCount: 67,
    seller: "Kudzai Chaka",
    availability: "Limited",
    image: "/pictures/Student Browsing Wireless Headphones Marketplace.png",
    alt: "Campus backpack",
  },
  {
    id: "p8",
    name: "Student Planner 2026",
    category: "Books",
    price: 12.0,
    rating: 4.3,
    ratingsCount: 54,
    seller: "Rudo Mhere",
    availability: "In Stock",
    image: "/pictures/pexels-oacthecreator-10604068.jpg",
    alt: "Student planner 2026",
  },
];
