import { Link } from "react-router-dom";
import { ALL_PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "./ProductCard";

export default function ShopByCategory() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-560 mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.4em] text-xs uppercase mb-3">
            Explore Everything
          </p>
          <h2 className="font-serif text-5xl font-bold text-white mb-4">
            Shop By Category
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="w-16 h-px bg-gold/40" />
            <span className="text-gold text-xs">◆</span>
            <span className="w-16 h-px bg-gold/40" />
          </div>
        </div>

        {/* One section per category */}
        <div className="space-y-24">
          {CATEGORIES.map((cat, catIndex) => {
            const products = ALL_PRODUCTS.filter(
              (p) => p.category === cat.name,
            ).slice(0, 4);

            if (products.length === 0) return null;

            const isEven = catIndex % 2 === 0;

            return (
              <div key={cat.name}>
                {/* Category heading row */}
                <div
                  className={`flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8 ${isEven ? "" : "md:flex-row-reverse"}`}
                >
                  <div
                    className={`flex items-center gap-5 ${isEven ? "" : "md:flex-row-reverse"}`}
                  >
                    <div className={isEven ? "text-left" : "md:text-right"}>
                      <p className="text-gold text-xs uppercase tracking-widest mb-1">
                        {products.length} watches available
                      </p>
                      <h3 className="font-serif text-3xl md:text-4xl font-bold text-white">
                        {cat.name}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">{cat.desc}</p>
                    </div>
                  </div>

                  {/* View all link */}
                  <Link
                    to={`/category/${cat.name}`}
                    className="group flex items-center gap-2 border border-gold/30 hover:border-gold text-gold hover:bg-gold hover:text-black px-5 py-2.5 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 flex-shrink-0"
                  >
                    View All
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>

                {/* Thin gold divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-8" />

                {/* Products grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                  {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>

                {/* Mobile view all */}
                <div className="mt-6 text-center md:hidden">
                  <Link
                    to={`/category/${cat.name}`}
                    className="inline-flex items-center gap-2 text-gold hover:text-white border border-gold/30 hover:border-gold/60 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
                  >
                    See all {cat.name} watches →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
