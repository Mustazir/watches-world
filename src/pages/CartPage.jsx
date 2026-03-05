import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";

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

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0)
    return (
      <div className="pt-32 min-h-screen text-center px-4">
        <div className="text-8xl mb-6"> </div>
        <h2 className="font-serif text-3xl text-white mb-4">
          Your cart is empty
        </h2>
        <p className="text-gray-400 mb-8">
          Discover our premium timepieces and add them to your cart.
        </p>
        <Link
          to="/products"
          className="bg-gold hover:bg-gold-dark text-black font-bold px-10 py-3 rounded-xl transition-all hover:scale-105 uppercase text-sm"
        >
          Browse Products
        </Link>
      </div>
    );

  return (
    <div className="pt-24 min-h-screen pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-4xl font-bold text-white">
            Shopping Cart
          </h1>
          <button
            onClick={clearCart}
            className="text-red-400 hover:text-red-300 text-sm border border-red-400/30 px-3 py-1 rounded transition-colors"
          >
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const price = item.salePrice || item.price;
              return (
                <div
                  key={item.id}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4 items-center"
                >
                  <div
                    className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer bg-gray-900"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    <img
                      src={item.image}
                      alt={item.model}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/80x80/1a1a1a/D4AF37?text=⌚";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gold text-xs uppercase tracking-wider">
                      {item.brand}
                    </p>
                    <p
                      className="text-white font-semibold truncate cursor-pointer hover:text-gold"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      {item.model}
                    </p>
                    <p className="text-gold font-bold">
                      ${price.toLocaleString()}
                    </p>
                  </div>
                  {/* Qty controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold/20 text-white hover:text-gold flex items-center justify-center font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="text-white font-semibold w-6 text-center">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold/20 text-white hover:text-gold flex items-center justify-center font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">
                      ${(price * item.qty).toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-300 text-xs mt-1 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="bg-white/5 border border-gold/20 rounded-2xl p-6 h-fit sticky top-24">
            <h2 className="text-gold font-semibold text-lg mb-4 uppercase tracking-wider">
              Order Summary
            </h2>
            <div className="space-y-2 text-sm mb-4 border-b border-white/10 pb-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-gray-400"
                >
                  <span className="truncate flex-1 mr-2">
                    {item.model} ×{item.qty}
                  </span>
                  <span>
                    $
                    {(
                      (item.salePrice || item.price) * item.qty
                    ).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-gray-400 text-sm mb-2">
              <span>Subtotal</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-400 text-sm mb-4">
              <span>Shipping</span>
              <span className="text-green-400">
                {cartTotal >= 200 ? "Free" : "$15"}
              </span>
            </div>
            <div className="flex justify-between text-white font-bold text-lg border-t border-white/10 pt-4 mb-6">
              <span>Total</span>
              <span className="text-gold">
                ${(cartTotal + (cartTotal >= 200 ? 0 : 15)).toLocaleString()}
              </span>
            </div>
            <button
              onClick={() => navigate("/buy/cart")}
              className="w-full bg-gold hover:bg-gold-dark text-black font-bold py-3 rounded-xl uppercase tracking-wider text-sm transition-all hover:scale-105"
            >
              Proceed to Checkout
            </button>
            <Link
              to="/products"
              className="block text-center text-gold hover:underline text-sm mt-3"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
