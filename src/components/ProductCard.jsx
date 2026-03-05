import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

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

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const emoji = EMOJIS[product.id % EMOJIS.length];
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  return (
    <div className="group bg-white/5 border border-white/10 hover:border-gold/40 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-gold/10 flex flex-col cursor-pointer">
      {/* Image — click goes to detail */}
      <div
        className="relative bg-black h-36 sm:h-52 overflow-hidden flex items-center justify-center"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded tracking-wider uppercase ${product.badge === "BESTSELLER" ? "bg-gold text-black" : "bg-white/10 text-gold border border-gold/40"}`}
          >
            {product.badge}
          </span>
        )}
        {hasDiscount && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{discountPct}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-gold text-[10px] sm:text-xs tracking-wider uppercase mb-0.5">{product.brand}</p>
        <h3
            className="text-white font-semibold text-sm sm:text-base mb-2 hover:text-gold transition-colors cursor-pointer line-clamp-1"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.model}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-gold font-bold text-lg">
            $
            {(hasDiscount ? product.salePrice : product.price).toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-gray-500 line-through text-sm">
              ${product.price.toLocaleString()}
            </span>
          )}
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-xs ${i < Math.floor(product.rating) ? "text-gold" : "text-gray-600"}`}
            >
              ★
            </span>
          ))}
          <span className="text-gray-400 text-xs ml-1">{product.rating}</span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <button
            onClick={() => {
              addToCart(product);
            }}
            className="flex-1 bg-gold hover:bg-gold-dark text-black text-xs font-bold py-2 rounded transition-all hover:scale-105"
          >
            Add to Cart
          </button>
          <button
            onClick={() => navigate(`/product/${product.id}`)}
            className="flex-1 border border-gold/40 text-gold hover:bg-gold/10 text-xs font-semibold py-2 rounded transition-all"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
