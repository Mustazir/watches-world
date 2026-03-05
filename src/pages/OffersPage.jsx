import { useState, useEffect } from "react";
import { ALL_PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

function getTimeLeft() {
  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(23, 59, 59);
  const diff = Math.max(target - new Date(), 0);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function OffersPage() {
  const [time, setTime] = useState(getTimeLeft());
  const [sort, setSort] = useState("discount");

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  const discounted = ALL_PRODUCTS.filter(
    (p) => p.salePrice && p.salePrice < p.price,
  ).map((p) => ({
    ...p,
    discountPct: Math.round(((p.price - p.salePrice) / p.price) * 100),
  }));

  const sorted = [...discounted].sort((a, b) => {
    if (sort === "discount") return b.discountPct - a.discountPct;
    if (sort === "price_low") return a.salePrice - b.salePrice;
    if (sort === "price_high") return b.salePrice - a.salePrice;
    if (sort === "rating") return b.rating - a.rating;
    return 0;
  });

  const totalSavings = discounted.reduce(
    (sum, p) => sum + (p.price - p.salePrice),
    0,
  );

  return (
    <div className="pt-16 min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="relative bg-gradient-to-br from-yellow-950 via-black to-black py-16 px-4 overflow-hidden">
        {/* bg glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/10 blur-3xl rounded-full pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-block bg-red-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 animate-pulse">
            Limited Time Offer
          </span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-3">
            MEGA <span className="text-gold">SALE</span>
          </h1>
          <p className="text-gray-300 text-xl mb-2">
            Up to <span className="text-gold font-bold text-2xl">40% OFF</span>{" "}
            on Premium Timepieces
          </p>
          <p className="text-gray-500 text-sm mb-8">
            {discounted.length} watches on sale · Save up to $
            {totalSavings.toLocaleString()}
          </p>

          {/* Countdown */}
          <div className="flex justify-center gap-3 mb-4">
            {[
              ["Days", time.days],
              ["Hours", time.hours],
              ["Mins", time.mins],
              ["Secs", time.secs],
            ].map(([label, val]) => (
              <div
                key={label}
                className="bg-black/60 border border-gold/30 rounded-2xl px-4 py-4 min-w-[76px] backdrop-blur"
              >
                <div className="text-3xl font-bold font-mono text-gold">
                  {pad(val)}
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-xs">
            Sale ends when the timer hits zero
          </p>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="bg-gold/10 border-y border-gold/20 py-4 px-4">
        <div className="max-w-560 mx-auto flex flex-wrap justify-center gap-8 text-center">
          {[
            { label: "Watches On Sale", value: discounted.length },
            {
              label: "Max Discount",
              value: `${Math.max(...discounted.map((p) => p.discountPct))}%`,
            },
            {
              label: "Total Savings",
              value: `$${totalSavings.toLocaleString()}`,
            },
            {
              label: "Brands On Sale",
              value: [...new Set(discounted.map((p) => p.brand))].length,
            },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-gold font-bold text-2xl font-serif">
                {s.value}
              </p>
              <p className="text-gray-400 text-xs uppercase tracking-wider">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Products ── */}
      <div className="max-w-560 mx-auto px-4 py-12 pb-20">
        {/* Sort bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold text-white">
              Discounted Watches
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              {sorted.length} deals available right now
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-gray-400 text-xs uppercase tracking-wider">
              Sort:
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-xl text-sm focus:outline-none focus:border-gold transition-colors"
            >
              <option value="discount">Highest Discount</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Discount badge cards */}
        {sorted.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <div className="text-6xl mb-4">🏷️</div>
            <p className="text-xl">No discounted watches right now.</p>
            <p className="text-sm mt-2">
              Add <code className="text-gold">salePrice</code> to products in
              your JSON to show offers here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sorted.map((p) => (
              <div key={p.id} className="relative">
                {/* Discount ribbon */}
                <div className="absolute -top-2 -left-2 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg shadow-red-500/30">
                  -{p.discountPct}% OFF
                </div>
                {/* Savings badge */}
                <div className="absolute -top-2 -right-2 z-10 bg-green-600 text-white text-xs font-bold px-2 py-1.5 rounded-xl shadow-lg">
                  Save ${(p.price - p.salePrice).toLocaleString()}
                </div>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
