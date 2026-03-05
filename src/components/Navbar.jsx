import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { BRANDS, CATEGORIES, ALL_PRODUCTS } from "../data/products";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userDropOpen, setUserDropOpen] = useState(false);
  const [sidebar, setSidebar] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  // Escape key closes everything
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSidebar(null);
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  // Live search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results = ALL_PRODUCTS.filter(
      (p) =>
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q),
    ).slice(0, 6);
    setSearchResults(results);
  }, [searchQuery]);

  const handleLogout = () => {
    logout();
    setUserDropOpen(false);
    navigate("/");
  };

  const toggleSidebar = (type) =>
    setSidebar((prev) => (prev === type ? null : type));

  const handleSearchSelect = (id) => {
    navigate(`/product/${id}`);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* ── Overlay ── */}
      {(sidebar || searchOpen) && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => {
            setSidebar(null);
            setSearchOpen(false);
            setSearchQuery("");
          }}
        />
      )}

      {/* ── Category Sidebar ── */}
      <div
        className={`fixed top-0 left-0 h-full w-80 z-50 bg-gray-950 border-r border-gold/20 transform transition-transform duration-300 ease-in-out ${sidebar === "categories" ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/20">
          <div>
            <p className="text-gold text-xs uppercase tracking-widest mb-0.5">
              Browse
            </p>
            <h2 className="font-serif text-2xl font-bold text-white">
              Categories
            </h2>
          </div>
          <button
            onClick={() => setSidebar(null)}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold/20 flex items-center justify-center text-gray-400 hover:text-gold transition-all"
          >
            ✕
          </button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-80px)]">
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/category/${cat.name}`}
                onClick={() => setSidebar(null)}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-gold/10 border border-white/5 hover:border-gold/30 transition-all duration-200 hover:scale-[1.02]"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl flex-shrink-0 border border-white/10`}
                >
                  {cat.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold group-hover:text-gold transition-colors">
                    {cat.name}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5 truncate">
                    {cat.desc}
                  </p>
                </div>
                <svg
                  className="w-4 h-4 text-gray-600 group-hover:text-gold transition-colors flex-shrink-0"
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
            ))}
          </div>
          <Link
            to="/products"
            onClick={() => setSidebar(null)}
            className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-gold/30 text-gold hover:bg-gold hover:text-black font-semibold text-sm uppercase tracking-wider transition-all duration-200 hover:scale-105"
          >
            View All Products →
          </Link>
        </div>
      </div>

      {/* ── Brands Sidebar ── */}
      <div
        className={`fixed top-0 left-0 h-full w-80 z-50 bg-gray-950 border-r border-gold/20 transform transition-transform duration-300 ease-in-out ${sidebar === "brands" ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/20">
          <div>
            <p className="text-gold text-xs uppercase tracking-widest mb-0.5">
              Explore
            </p>
            <h2 className="font-serif text-2xl font-bold text-white">Brands</h2>
          </div>
          <button
            onClick={() => setSidebar(null)}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold/20 flex items-center justify-center text-gray-400 hover:text-gold transition-all"
          >
            ✕
          </button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-80px)]">
          <div className="space-y-2">
            {BRANDS.map((brand, i) => (
              <Link
                key={brand}
                to={`/brand/${brand}`}
                onClick={() => setSidebar(null)}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-gold/10 border border-white/5 hover:border-gold/30 transition-all duration-200 hover:scale-[1.02]"
              >
                <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 group-hover:border-gold/30 flex items-center justify-center flex-shrink-0 transition-colors">
                  <span className="text-gold/60 group-hover:text-gold font-mono text-sm font-bold transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold group-hover:text-gold transition-colors">
                    {brand}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    View collection →
                  </p>
                </div>
                <svg
                  className="w-4 h-4 text-gray-600 group-hover:text-gold transition-colors flex-shrink-0"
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
            ))}
          </div>
          <Link
            to="/products"
            onClick={() => setSidebar(null)}
            className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-gold/30 text-gold hover:bg-gold hover:text-black font-semibold text-sm uppercase tracking-wider transition-all duration-200 hover:scale-105"
          >
            Browse All Products →
          </Link>
        </div>
      </div>

      {/* ── Search Overlay ── */}
      {searchOpen && (
        <div className="fixed top-16 left-0 right-0 z-50 px-4 py-4">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search watches, brands, categories..."
                className="w-full bg-gray-950 border-2 border-gold/50 focus:border-gold text-white placeholder-gray-500 px-5 py-4 pr-16 rounded-2xl text-base outline-none transition-colors shadow-2xl shadow-black"
              />
              <button
                type="submit"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gold hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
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
              </button>
            </form>

            {/* Results dropdown */}
            {searchResults.length > 0 && (
              <div className="mt-2 bg-gray-950 border border-gold/20 rounded-2xl overflow-hidden shadow-2xl">
                {searchResults.map((p) => {
                  const price = p.salePrice || p.price;
                  const hasDiscount = p.salePrice && p.salePrice < p.price;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleSearchSelect(p.id)}
                      className="w-full flex items-center gap-4 px-4 py-3 hover:bg-gold/10 transition-colors border-b border-white/5 last:border-0 text-left"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-900 flex-shrink-0">
                        <img
                          src={p.image}
                          alt={p.model}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = "";
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gold text-xs uppercase tracking-wider">
                          {p.brand}
                        </p>
                        <p className="text-white font-semibold text-sm truncate">
                          {p.model}
                        </p>
                        <p className="text-gray-400 text-xs">{p.category}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-gold font-bold">
                          ${price.toLocaleString()}
                        </p>
                        {hasDiscount && (
                          <p className="text-gray-500 line-through text-xs">
                            ${p.price.toLocaleString()}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
                <button
                  onClick={handleSearchSubmit}
                  className="w-full py-3 text-gold hover:bg-gold/10 text-sm font-semibold transition-colors text-center"
                >
                  See all results for "{searchQuery}" →
                </button>
              </div>
            )}

            {searchQuery && searchResults.length === 0 && (
              <div className="mt-2 bg-gray-950 border border-white/10 rounded-2xl p-6 text-center shadow-2xl">
                <p className="text-gray-400 text-sm">
                  No watches found for "
                  <span className="text-white">{searchQuery}</span>"
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Main Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur border-b border-gold/20">
        <div className="max-w-560 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              onClick={() => setSidebar(null)}
              className="font-serif text-2xl font-bold text-gold tracking-widest flex-shrink-0"
            >
              ChronoLux
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                onClick={() => setSidebar(null)}
                className="text-gray-300 hover:text-gold transition-colors text-sm tracking-wider uppercase"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setSidebar(null)}
                className="text-gray-300 hover:text-gold transition-colors text-sm tracking-wider uppercase"
              >
                Collections
              </Link>
              <button
                onClick={() => toggleSidebar("categories")}
                className={`flex items-center gap-1.5 text-sm tracking-wider uppercase transition-colors ${sidebar === "categories" ? "text-gold" : "text-gray-300 hover:text-gold"}`}
              >
                Categories
                <svg
                  className={`w-3 h-3 transition-transform duration-300 ${sidebar === "categories" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() => toggleSidebar("brands")}
                className={`flex items-center gap-1.5 text-sm tracking-wider uppercase transition-colors ${sidebar === "brands" ? "text-gold" : "text-gray-300 hover:text-gold"}`}
              >
                Brands
                <svg
                  className={`w-3 h-3 transition-transform duration-300 ${sidebar === "brands" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <Link
                to="/offers"
                onClick={() => setSidebar(null)}
                className="text-gray-300 hover:text-gold transition-colors text-sm tracking-wider uppercase"
              >
                Offers
              </Link>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Search button */}
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setSidebar(null);
                  setMobileOpen(false);
                }}
                className={`transition-colors ${searchOpen ? "text-gold" : "text-gray-300 hover:text-gold"}`}
              >
                {searchOpen ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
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
                )}
              </button>

              {/* Cart */}
              <Link
                to="/cart"
                onClick={() => setSidebar(null)}
                className="relative text-gray-300 hover:text-gold transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m13-9l2 9M9 21a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span
                    className="absolute -top-2 -right-2 bg-gold text-black text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center"
                    style={{ fontSize: "10px" }}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User area — text shown on desktop */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => {
                      setUserDropOpen(!userDropOpen);
                      setSidebar(null);
                    }}
                    className="flex items-center gap-2 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-gold text-black font-bold text-sm flex items-center justify-center group-hover:bg-gold-dark transition-colors">
                      {user.avatar || user.name[0].toUpperCase()}
                    </div>
                    <span className="hidden md:block text-gray-300 group-hover:text-gold text-sm transition-colors">
                      {user.name.split(" ")[0]}
                    </span>
                    <svg
                      className={`hidden md:block w-3 h-3 text-gray-400 transition-transform ${userDropOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {userDropOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-gray-900 border border-gold/20 rounded-xl shadow-xl overflow-hidden z-50">
                      <div className="px-4 py-3 border-b border-white/10 bg-gold/5">
                        <p className="text-white font-semibold text-sm truncate">
                          {user.name}
                        </p>
                        <p className="text-gray-400 text-xs truncate">
                          {user.email}
                        </p>
                      </div>
                      {[
                        { label: "  My Profile", to: "/profile" },
                        { label: "   My Orders", to: "/orders" },
                        { label: " Cart", to: "/cart" },
                      ].map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setUserDropOpen(false)}
                          className="block px-4 py-2.5 text-gray-300 hover:text-gold hover:bg-white/5 text-sm transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2.5 text-red-400 hover:bg-white/5 text-sm transition-colors border-t border-white/10"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link
                    to="/login"
                    onClick={() => setSidebar(null)}
                    className="text-gray-300 hover:text-gold text-sm transition-colors uppercase tracking-wider"
                  >
                    Login
                  </Link>
                  <span className="text-gray-600">|</span>
                  <Link
                    to="/signup"
                    onClick={() => setSidebar(null)}
                    className="text-gold hover:text-white text-sm transition-colors uppercase tracking-wider font-semibold"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Hamburger */}
              <button
                className="md:hidden text-gray-300 hover:text-gold"
                onClick={() => {
                  setMobileOpen(!mobileOpen);
                  setSidebar(null);
                }}
              >
                {mobileOpen ? (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* ── Mobile Menu ── */}
          {mobileOpen && (
            <div className="md:hidden pb-6 border-t border-gold/20 mt-2 space-y-2 max-h-[80vh] overflow-y-auto">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-gray-300 hover:text-gold text-sm tracking-wider uppercase"
              >
                Home
              </Link>
              <Link
                to="/products"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-gray-300 hover:text-gold text-sm tracking-wider uppercase"
              >
                Collections
              </Link>
              <Link
                to="/offers"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-gold text-sm tracking-wider uppercase font-semibold"
              >
                Offers
              </Link>

              <div className="py-2">
                <p className="text-gold/60 text-xs uppercase tracking-widest mb-2 px-1">
                  Categories
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      to={`/category/${cat.name}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 py-2 px-3 rounded-xl bg-white/5 hover:bg-gold/10 border border-white/5 hover:border-gold/30 transition-all"
                    >
                      <span className="text-lg">{cat.icon}</span>
                      <span className="text-gray-300 text-sm">{cat.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="py-2">
                <p className="text-gold/60 text-xs uppercase tracking-widest mb-2 px-1">
                  Brands
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {BRANDS.map((brand) => (
                    <Link
                      key={brand}
                      to={`/brand/${brand}`}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 px-3 text-gray-400 hover:text-gold text-sm transition-colors rounded-lg hover:bg-white/5"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              </div>

              {user ? (
                <div className="border-t border-white/10 pt-3 space-y-1">
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-gray-300 hover:text-gold text-sm"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/orders"
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-gray-300 hover:text-gold text-sm"
                  >
                    Orders
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileOpen(false);
                    }}
                    className="block py-2 text-red-400 text-sm w-full text-left"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="border-t border-white/10 pt-3 flex gap-4">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="text-gray-300 hover:text-gold text-sm"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="text-gold font-semibold text-sm"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
