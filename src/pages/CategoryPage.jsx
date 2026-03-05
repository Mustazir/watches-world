import { useParams, Link } from "react-router-dom";
import { ALL_PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CategoryPage({ addToCart, toggleWishlist, wishlist }) {
  const { name } = useParams();
  const cat = CATEGORIES.find((c) => c.name === name);
  const products = ALL_PRODUCTS.filter((p) => p.category === name);

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-b from-gray-900 to-luxury py-12 px-4 text-center mb-8">
        <div className="text-5xl mb-3">{cat?.icon || "⌚"}</div>
        <h1 className="font-serif text-5xl font-bold text-white mb-2">
          {name} Watches
        </h1>
        <p className="text-gray-400">{cat?.desc}</p>
        <Link
          to="/products"
          className="inline-block mt-4 text-gold hover:underline text-sm"
        >
          ← Back to All Products
        </Link>
      </div>

      <div className="max-w-560 mx-auto px-4 pb-20">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              to={`/category/${c.name}`}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${c.name === name ? "bg-gold border-gold text-black font-semibold" : "border-white/20 text-gray-400 hover:border-gold hover:text-gold"}`}
            >
              {c.icon} {c.name}
            </Link>
          ))}
        </div>

        <p className="text-gray-400 text-sm mb-6">
          {products.length} watches in {name}
        </p>

        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <div className="text-6xl mb-4">⌚</div>
            <p>No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                wishlist={wishlist}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
