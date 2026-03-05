import { useParams, useNavigate, Link } from "react-router-dom";
import { ALL_PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const EMOJIS = [
  "⌚",
  "🕐",
  "🕑",
  "🕒",
  "🕓",
  "🕔",
  "🕕",
  "🕖",
  "🕗",
  "🕘",
  "🕙",
  "🕚",
  "🕛",
  "🕜",
  "🕝",
  "🕞",
  "🕟",
  "🕠",
  "🕡",
  "🕢",
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = ALL_PRODUCTS.find((p) => p.id === Number(id));
  const [added, setAdded] = useState(false);

  if (!product)
    return (
      <div className="pt-32 text-center text-gray-400">
        <p className="text-2xl mb-4">Product not found.</p>
        <Link to="/products" className="text-gold hover:underline">
          ← Back to Products
        </Link>
      </div>
    );

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;
  const emoji = EMOJIS[product.id % EMOJIS.length];
  const related = ALL_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-24 min-h-screen pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/products"
          className="text-gold hover:underline text-sm mb-6 inline-block"
        >
          ← Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="bg-black rounded-3xl overflow-hidden h-96 relative">
            <img
              src={product.image}
              alt={`${product.brand} ${product.model}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 text-sm font-bold px-3 py-1 rounded-full ${product.badge === "BESTSELLER" ? "bg-gold text-black" : "bg-white/10 text-gold border border-gold/40"}`}
              >
                {product.badge}
              </span>
            )}
            {hasDiscount && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{discountPct}% OFF
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-gold tracking-widest text-sm uppercase mb-1">
              {product.brand}
            </p>
            <h1 className="font-serif text-4xl font-bold text-white mb-2">
              {product.model}
            </h1>
            <p className="text-gray-400 text-xs uppercase tracking-wider mb-4">
              Category:{" "}
              <span className="text-gray-300">{product.category}</span>
            </p>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-lg ${i < Math.floor(product.rating) ? "text-gold" : "text-gray-600"}`}
                >
                  ★
                </span>
              ))}
              <span className="text-gray-400 text-sm ml-2">
                {product.rating} / 5.0
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-gold font-bold text-4xl">
                $
                {(hasDiscount
                  ? product.salePrice
                  : product.price
                ).toLocaleString()}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-gray-500 line-through text-xl">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-sm font-bold px-3 py-1 rounded-full">
                    Save ${(product.price - product.salePrice).toLocaleString()}
                  </span>
                </>
              )}
            </div>

            <p className="text-gray-300 leading-relaxed mb-8">{product.desc}</p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                "Swiss Craftsmanship",
                "Sapphire Crystal",
                "2-Year Warranty",
                "Free Shipping",
              ].map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 text-sm text-gray-400"
                >
                  <span className="text-gold">✓</span> {f}
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 ${added ? "bg-green-500 text-white" : "bg-gold hover:bg-gold-dark text-black"}`}
              >
                {added ? "✅ Added to Cart!" : " Add to Cart"}
              </button>
              <button
                onClick={() => navigate(`/buy/${product.id}`)}
                className="flex-1 border-2 border-gold text-gold hover:bg-gold hover:text-black py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105"
              >
                Buy Now
              </button>
            </div>

            <div className="mt-4 flex gap-4 text-sm text-gray-400">
              <span> Free shipping on this item</span>
              <span> 30-day returns</span>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl text-white font-bold mb-6">
              Related Watches
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => {
                const em = EMOJIS[p.id % EMOJIS.length];
                const hasDis = p.salePrice && p.salePrice < p.price;
                return (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="bg-white/5 border border-white/10 hover:border-gold/40 rounded-xl p-4 cursor-pointer transition-all hover:scale-105 hover:bg-gold/5"
                  >
                    <img
                      src={p.image}
                      alt={p.model}
                      className="w-full h-28 object-cover rounded-lg mb-3"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    <p className="text-gold text-xs">{p.brand}</p>
                    <p className="text-white text-sm font-semibold">
                      {p.model}
                    </p>
                    <p className="text-gold font-bold mt-1">
                      ${(hasDis ? p.salePrice : p.price).toLocaleString()}
                    </p>
                    {hasDis && (
                      <p className="text-gray-500 line-through text-xs">
                        ${p.price.toLocaleString()}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
