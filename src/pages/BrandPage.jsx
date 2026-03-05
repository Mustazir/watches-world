import { useParams, Link } from "react-router-dom";
import { ALL_PRODUCTS, BRANDS, BRAND_OBJECTS } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function BrandPage() {
  const { name } = useParams();
  const brandObj = BRAND_OBJECTS.find((b) => b.name === name);
  const products = ALL_PRODUCTS.filter((p) => p.brand === name);

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-b from-gray-900 to-luxury py-12 px-4 text-center mb-8">
        {brandObj?.logo && (
          <img
            src={brandObj.logo}
            alt={name}
            className="h-12 object-contain mx-auto mb-4 opacity-90"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        )}
        <p className="text-gold tracking-widest text-sm uppercase mb-2">
          Brand Collection
        </p>
        <h1 className="font-serif text-5xl font-bold text-white mb-2">
          {name}
        </h1>
        <p className="text-gray-400">{products.length} timepieces available</p>
        <Link
          to="/products"
          className="inline-block mt-4 text-gold hover:underline text-sm"
        >
          ← All Products
        </Link>
      </div>

      <div className="max-w-560 mx-auto px-4 pb-20">
        {/* Brand tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {BRANDS.map((b) => (
            <Link
              key={b}
              to={`/brand/${b}`}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${b === name ? "bg-gold border-gold text-black font-semibold" : "border-white/20 text-gray-400 hover:border-gold hover:text-gold"}`}
            >
              {b}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <div className="text-6xl mb-4">⌚</div>
            <p>No products found for this brand.</p>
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
