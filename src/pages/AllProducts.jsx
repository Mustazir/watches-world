import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ALL_PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

const BRANDS = [...new Set(ALL_PRODUCTS.map((p) => p.brand))];
const SORT_OPTIONS = [
  "Default",
  "Price: Low to High",
  "Price: High to Low",
  "Rating",
];

export default function AllProducts() {
  const location = useLocation();
  const navigate = useNavigate();

  // Read search param from URL every time location changes
  const getUrlSearch = () =>
    new URLSearchParams(location.search).get("search") || "";

  const [search, setSearch] = useState(getUrlSearch);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sort, setSort] = useState("Default");
  const [maxPrice, setMaxPrice] = useState(15000);

  // Sync search input when URL param changes (e.g. from navbar search)
  useEffect(() => {
    const q = getUrlSearch();
    setSearch(q);
  }, [location.search]);

  // Update URL when user types in the search box
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);
    if (val.trim()) {
      navigate(`/products?search=${encodeURIComponent(val.trim())}`, {
        replace: true,
      });
    } else {
      navigate("/products", { replace: true });
    }
  };

  const handleReset = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSort("Default");
    setMaxPrice(15000);
    navigate("/products", { replace: true });
  };

  let products = ALL_PRODUCTS.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      p.brand.toLowerCase().includes(q) ||
      p.model.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    const matchCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchBrand = selectedBrand === "All" || p.brand === selectedBrand;
    const matchPrice = p.price <= maxPrice;
    return matchSearch && matchCat && matchBrand && matchPrice;
  });

  if (sort === "Price: Low to High")
    products = [...products].sort((a, b) => a.price - b.price);
  if (sort === "Price: High to Low")
    products = [...products].sort((a, b) => b.price - a.price);
  if (sort === "Rating")
    products = [...products].sort((a, b) => b.rating - a.rating);

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-gray-900 to-luxury py-12 px-4 text-center mb-8">
        <h1 className="font-serif text-5xl font-bold text-white mb-3">
          {search ? `Results for "${search}"` : "All Collections"}
        </h1>
        <p className="text-gray-400">
          {search
            ? `${products.length} watch${products.length !== 1 ? "es" : ""} found`
            : "Explore our complete range of premium timepieces"}
        </p>
      </div>

      <div className="max-w-560 mx-auto px-4 pb-20">
        {/* Filters */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-8 flex flex-wrap gap-4 items-end">
          {/* Search input */}
          <div className="flex-1 min-w-[200px]">
            <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
              Search
            </label>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Brand, model or category..."
                className="w-full bg-black/40 border border-white/10 text-white placeholder-gray-600 px-4 py-2 pl-9 rounded text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-black/40 border border-white/10 text-white px-4 py-2 rounded text-sm focus:outline-none focus:border-gold"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
              Brand
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-black/40 border border-white/10 text-white px-4 py-2 rounded text-sm focus:outline-none focus:border-gold"
            >
              <option value="All">All Brands</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
              Sort By
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-black/40 border border-white/10 text-white px-4 py-2 rounded text-sm focus:outline-none focus:border-gold"
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Price range */}
          <div className="min-w-[200px]">
            <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
              Max Price:{" "}
              <span className="text-gold">${maxPrice.toLocaleString()}</span>
            </label>
            <input
              type="range"
              min={0}
              max={15000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-gold"
            />
          </div>

          {/* Reset */}
          <button
            onClick={handleReset}
            className="border border-gold/40 text-gold hover:bg-gold hover:text-black px-4 py-2 rounded text-sm transition-all"
          >
            Reset
          </button>
        </div>

        {/* Active filters display */}
        {(search || selectedCategory !== "All" || selectedBrand !== "All") && (
          <div className="flex flex-wrap gap-2 mb-6">
            {search && (
              <span className="bg-gold/10 border border-gold/30 text-gold text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
                🔍 "{search}"
                <button
                  onClick={() => {
                    setSearch("");
                    navigate("/products", { replace: true });
                  }}
                  className="hover:text-white"
                >
                  ✕
                </button>
              </span>
            )}
            {selectedCategory !== "All" && (
              <span className="bg-white/5 border border-white/20 text-gray-300 text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
                {selectedCategory}
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="hover:text-white"
                >
                  ✕
                </button>
              </span>
            )}
            {selectedBrand !== "All" && (
              <span className="bg-white/5 border border-white/20 text-gray-300 text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
                {selectedBrand}
                <button
                  onClick={() => setSelectedBrand("All")}
                  className="hover:text-white"
                >
                  ✕
                </button>
              </span>
            )}
          </div>
        )}

        {/* Results count */}
        <p className="text-gray-400 text-sm mb-6">
          Showing{" "}
          <span className="text-white font-semibold">{products.length}</span> of{" "}
          <span className="text-white font-semibold">
            {ALL_PRODUCTS.length}
          </span>{" "}
          products
        </p>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-24 text-gray-500">
            <div className="text-7xl mb-6">🔍</div>
            <p className="text-2xl font-serif text-white mb-2">
              No watches found
            </p>
            <p className="text-gray-400 mb-6">
              Try adjusting your search or filters.
            </p>
            <button
              onClick={handleReset}
              className="bg-gold hover:bg-gold-dark text-black font-bold px-8 py-3 rounded-xl transition-all hover:scale-105 uppercase text-sm"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
