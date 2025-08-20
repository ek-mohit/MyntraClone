// MyntraHome.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Heart,
  ShoppingBag,
  User,
  Search,
  ChevronLeft,
  ChevronRight,
  Star,
  Sparkles,
} from "lucide-react";

// ---------------- Mock Data ----------------
const navLinks = [
  { label: "Men" },
  { label: "Women" },
  { label: "Kids" },
  { label: "Home & Living" },
  { label: "Beauty" },
  { label: "Studio", badge: "NEW" },
];

const heroSlides = [
   "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=1600&q=80",

  "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
];

const categories = [
  {
    title: "T-Shirts",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Dresses",
    img:  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80",
  
  },
  {
    title: "Sneakers",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Ethnic Wear",
    img: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=1200&q=80",
  
  
  },
  {
    title: "Accessories",
    img: "https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=1200&auto=format&fit=crop",
  },
];

const mockProducts = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  brand: ["H&M", "Roadster", "HRX", "Zara", "U.S. Polo", "Levi's"][i % 6],
  title: [
    "Printed Cotton T-shirt",
    "Slim Fit Jeans",
    "Running Shoes",
    "Floral Summer Dress",
    "Casual Sneakers",
    "Oversized Hoodie",
  ][i % 6],
  price: 499 + (i % 6) * 150,
  mrp: 1299 + (i % 6) * 200,
  discount: 50 - (i % 5) * 5,
  rating: 3.6 + (i % 5) * 0.3,
  img: [
    "https://images.unsplash.com/photo-1583002874155-61a45e1e0836?auto=format&fit=crop&w=1200&q=80",
     "https://images.unsplash.com/photo-1593032465171-8b08c66b56a2?auto=format&fit=crop&w=1200&q=80",
  
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?q=80&w=1200&auto=format&fit=crop",
  ][i % 6],
}));

function classNames(...c) {
  return c.filter(Boolean).join(" ");
}

// ---------------- Components ----------------
function TopBar() {
  return (
    <div className="w-full bg-pink-600 text-white text-xs sm:text-sm font-medium tracking-wide">
      <div className="max-w-7xl mx-auto px-3 py-1.5 flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />
        <p>
          End of Season Sale is LIVE — Extra 10% off on orders above ₹1,999. Use
          code <span className="font-bold">STYLE10</span>
        </p>
      </div>
    </div>
  );
}

function Header({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-pink-600 text-white grid place-items-center font-extrabold">
            M
          </div>
          <span className="font-extrabold tracking-wider text-lg">MYNTRA</span>
        </div>

        {/* Primary Nav */}
        <nav className="hidden lg:flex ml-8 gap-6 text-sm font-semibold">
          {navLinks.map((n) => (
            <a
              key={n.label}
              href="#"
              className={classNames(
                "uppercase tracking-wide hover:text-pink-600 transition relative",
                "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 hover:after:w-full after:bg-pink-600 after:transition-all"
              )}
            >
              {n.label}
              {n.badge && (
                <span className="ml-1 text-[10px] px-1.5 py-0.5 bg-yellow-200 rounded-full text-yellow-900 align-middle">
                  {n.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Search */}
        <div className="flex-1 flex items-center">
          <div className="w-full lg:w-7/12 ml-auto relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-100 focus:bg-white border focus:border-pink-500 outline-none transition"
            />
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <button className="flex flex-col items-center text-xs hover:text-pink-600">
            <User className="w-6 h-6" />
            <span className="hidden sm:block">Profile</span>
          </button>
          <button className="flex flex-col items-center text-xs hover:text-pink-600">
            <Heart className="w-6 h-6" />
            <span className="hidden sm:block">Wishlist</span>
          </button>
          <button className="relative flex flex-col items-center text-xs hover:text-pink-600">
            <ShoppingBag className="w-6 h-6" />
            <span className="hidden sm:block">Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [index, setIndex] = useState(0);
  const len = heroSlides.length;

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % len), 4000);
    return () => clearInterval(id);
  }, [len]);

  return (
    <section className="relative max-w-7xl mx-auto px-4 mt-4">
      <div className="relative overflow-hidden rounded-2xl shadow-sm">
        <img
          src={heroSlides[index]}
          alt="sale banner"
          className="w-full h-[42vw] sm:h-96 object-cover"
          loading="lazy"
        />
        <button
          onClick={() => setIndex((index - 1 + len) % len)}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white shadow"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => setIndex((index + 1) % len)}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white shadow"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
        SHOP BY CATEGORY
      </h2>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {categories.map((c) => (
          <a
            key={c.title}
            href="#"
            className="group rounded-2xl overflow-hidden border bg-white shadow-sm"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={c.img}
                alt={c.title}
                className="w-full h-full object-cover group-hover:scale-105 transition"
                loading="lazy"
              />
            </div>
            <div className="p-3">
              <p className="font-semibold text-sm group-hover:text-pink-600">
                {c.title}
              </p>
              <p className="text-xs text-gray-500">Up to 60% OFF</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ p }) {
  return (
    <div className="group rounded-2xl border bg-white overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="relative">
        <img
          src={p.img}
          alt={p.title}
          className="w-full h-64 object-cover"
          loading="lazy"
        />
        <button className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full hover:bg-white shadow">
          <Heart className="w-5 h-5" />
        </button>
      </div>
      <div className="p-3">
        <p className="text-sm text-gray-500 font-semibold">{p.brand}</p>
        <p className="text-sm truncate">{p.title}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-bold">₹{p.price}</span>
          <span className="text-xs line-through text-gray-400">₹{p.mrp}</span>
          <span className="text-xs text-green-600 font-semibold">
            ({p.discount}% OFF)
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1 text-xs">
          <Star className="w-4 h-4 fill-yellow-400" />
          <span className="font-medium">{p.rating.toFixed(1)}</span>
        </div>
        <button className="mt-3 w-full py-2 rounded-xl bg-pink-600 text-white text-sm font-semibold hover:bg-pink-700">
          Add to Bag
        </button>
      </div>
    </div>
  );
}

function ProductGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-10">
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-4">
        TRENDING PRODUCTS
      </h2>
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {mockProducts.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
        <div>
          <h4 className="font-extrabold text-gray-800 mb-3">ONLINE SHOPPING</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Men</li>
            <li>Women</li>
            <li>Kids</li>
            <li>Home & Living</li>
            <li>Beauty</li>
          </ul>
        </div>
        <div>
          <h4 className="font-extrabold text-gray-800 mb-3">CUSTOMER POLICIES</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>T&C</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="font-extrabold text-gray-800 mb-3">EXPERIENCE OUR APP</h4>
          <div className="flex gap-3">
            <div className="bg-black text-white rounded-xl px-3 py-2 text-xs">
              Google Play
            </div>
            <div className="bg-black text-white rounded-xl px-3 py-2 text-xs">
              App Store
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            © {new Date().getFullYear()} Myntra Clone
          </p>
        </div>
        <div>
          <h4 className="font-extrabold text-gray-800 mb-3">KEEP IN TOUCH</h4>
          <p className="text-gray-600">
            Subscribe for updates, new drops & offers.
          </p>
          <div className="mt-2 flex gap-2">
            <input
              className="flex-1 px-3 py-2 rounded-xl border"
              placeholder="Enter email"
            />
            <button className="px-4 py-2 rounded-xl bg-pink-600 text-white text-sm font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ---------------- Main Component ----------------
export default function MyntraHome() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-pink-50/40 text-gray-900">
      <Header />
      <Hero />
      <CategoryGrid />
      <ProductGrid />
      <Footer />
    </div>
  );
}
