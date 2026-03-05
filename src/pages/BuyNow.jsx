import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ALL_PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const PAYMENT_METHODS = [
  { id: "bkash", label: "bKash", icon: "   ", number: "01712-345678" },
  { id: "rocket", label: "Rocket", icon: "   ", number: "01819-876543" },
  { id: "nagad", label: "Nagad", icon: "   ", number: "01600-112233" },
  { id: "cod", label: "Cash on Delivery", icon: "   ", number: null },
];

function saveOrder(order) {
  const orders = JSON.parse(localStorage.getItem("cl_orders") || "[]");
  orders.unshift(order);
  localStorage.setItem("cl_orders", JSON.stringify(orders));
}

export default function BuyNow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();

  const isCart = id === "cart";
  const product = !isCart
    ? ALL_PRODUCTS.find((p) => p.id === Number(id))
    : null;

  const items = isCart ? cart : product ? [{ ...product, qty: 1 }] : [];
  const subtotal = isCart
    ? cartTotal
    : product
      ? product.salePrice || product.price
      : 0;
  const shipping = subtotal >= 200 ? 0 : 15;
  const total = subtotal + shipping;

  const [payMethod, setPayMethod] = useState("");
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    address: "",
    city: "",
    txn: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    setError("");
    if (!form.name || !form.phone || !form.address) {
      setError("Please fill all required fields.");
      return;
    }
    if (!payMethod) {
      setError("Please select a payment method.");
      return;
    }
    if (payMethod !== "cod" && !form.txn) {
      setError("Please enter your transaction number.");
      return;
    }
    if (items.length === 0) {
      setError("No items to order.");
      return;
    }

    const order = {
      id: "ORD-" + Date.now(),
      date: new Date().toLocaleDateString(),
      items,
      total,
      payMethod,
      txn: form.txn || "COD",
      address: `${form.address}, ${form.city}`,
      phone: form.phone,
      name: form.name,
      status: "Confirmed",
      userId: user?.id || "guest",
    };
    saveOrder(order);
    if (isCart) clearCart();
    setSubmitted(true);
  };

  if (!isCart && !product)
    return (
      <div className="pt-32 text-center text-gray-400">
        <p className="text-2xl mb-4">Product not found.</p>
        <Link to="/products" className="text-gold hover:underline">
          ← Back to Products
        </Link>
      </div>
    );

  if (submitted)
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white/5 border border-gold/30 rounded-3xl p-10 text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="font-serif text-3xl text-white font-bold mb-3">
            Order Placed!
          </h2>
          <p className="text-gray-400 mb-2">
            Thank you, <span className="text-gold">{form.name}</span>!
          </p>
          <p className="text-gray-400 text-sm mb-6">
            Your order of{" "}
            <span className="text-gold font-bold">{items.length} item(s)</span>{" "}
            totalling{" "}
            <span className="text-gold font-bold">
              ${total.toLocaleString()}
            </span>{" "}
            has been confirmed. We'll reach you at{" "}
            <span className="text-white">{form.phone}</span>.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate("/orders")}
              className="bg-gold hover:bg-gold-dark text-black font-bold px-6 py-3 rounded-xl transition-all hover:scale-105 uppercase text-sm"
            >
              My Orders
            </button>
            <button
              onClick={() => navigate("/")}
              className="border border-gold text-gold hover:bg-gold hover:text-black font-bold px-6 py-3 rounded-xl transition-all hover:scale-105 uppercase text-sm"
            >
              Home
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className="pt-24 min-h-screen pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          to={isCart ? "/cart" : `/product/${id}`}
          className="text-gold hover:underline text-sm mb-6 inline-block"
        >
          ← Back
        </Link>
        <h1 className="font-serif text-4xl font-bold text-white mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Info */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-gold font-semibold text-lg mb-4 uppercase tracking-wider">
                ① Delivery Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    label: "Full Name *",
                    name: "name",
                    placeholder: "Your full name",
                  },
                  {
                    label: "Phone Number *",
                    name: "phone",
                    placeholder: "01XXXXXXXXX",
                  },
                  {
                    label: "Delivery Address *",
                    name: "address",
                    placeholder: "House, Road, Area",
                    full: true,
                  },
                  {
                    label: "City",
                    name: "city",
                    placeholder: "Dhaka, Chittagong...",
                  },
                ].map((f) => (
                  <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
                    <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
                      {f.label}
                    </label>
                    <input
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="w-full bg-black/40 border border-white/10 text-white placeholder-gray-600 px-4 py-2.5 rounded text-sm focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-gold font-semibold text-lg mb-4 uppercase tracking-wider">
                ② Payment Method
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {PAYMENT_METHODS.map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPayMethod(pm.id)}
                    className={`border-2 rounded-xl py-3 px-2 text-center transition-all duration-200 hover:scale-105 ${payMethod === pm.id ? "border-gold bg-gold/10 shadow-lg shadow-gold/20" : "border-white/10 bg-white/5 hover:border-gold/40"}`}
                  >
                    <div className="text-2xl mb-1">{pm.icon}</div>
                    <div className="text-white text-xs font-semibold">
                      {pm.label}
                    </div>
                    {payMethod === pm.id && (
                      <div className="text-gold text-xs mt-1">✓ Selected</div>
                    )}
                  </button>
                ))}
              </div>

              {payMethod &&
                payMethod !== "cod" &&
                (() => {
                  const pm = PAYMENT_METHODS.find((p) => p.id === payMethod);
                  return (
                    <div className="bg-black/40 border border-gold/20 rounded-xl p-4 mt-3">
                      <p className="text-gray-300 text-sm mb-1">
                        Send{" "}
                        <span className="text-gold font-bold">
                          ${total.toLocaleString()}
                        </span>{" "}
                        to:
                      </p>
                      <p className="text-white font-mono text-lg font-bold mb-1">
                        {pm.label}:{" "}
                        <span className="text-gold">{pm.number}</span>
                      </p>
                      <p className="text-gray-400 text-xs mb-3">
                        Use "Send Money". Then enter your Transaction ID below.
                      </p>
                      <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
                        Transaction ID (TxID) *
                      </label>
                      <input
                        name="txn"
                        value={form.txn}
                        onChange={handleChange}
                        placeholder="e.g. TXN8ABC123456"
                        className="w-full bg-black/40 border border-white/10 text-white placeholder-gray-600 px-4 py-2.5 rounded text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                  );
                })()}

              {payMethod === "cod" && (
                <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-4 mt-3">
                  <p className="text-green-300 text-sm">
                    ✅ Pay when your order arrives at your door.
                  </p>
                </div>
              )}
            </div>

            {error && (
              <div className="bg-red-900/30 border border-red-500/40 rounded-xl p-4 text-red-300 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white/5 border border-gold/20 rounded-2xl p-6 sticky top-24">
              <h2 className="text-gold font-semibold text-lg mb-4 uppercase tracking-wider">
                Order Summary
              </h2>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => {
                  const price = item.salePrice || item.price;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 bg-black/30 rounded-xl p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.model}
                        className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/56x56/1a1a1a/D4AF37?text=⌚";
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-gold text-xs">{item.brand}</p>
                        <p className="text-white text-sm font-semibold truncate">
                          {item.model}
                        </p>
                        <p className="text-gray-400 text-xs">×{item.qty}</p>
                      </div>
                      <p className="text-gold font-bold text-sm">
                        ${(price * item.qty).toLocaleString()}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="space-y-2 text-sm border-t border-white/10 pt-4 mb-4">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-green-400">
                    {shipping === 0 ? "Free" : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg border-t border-white/10 pt-3 mt-2">
                  <span>Total</span>
                  <span className="text-gold">${total.toLocaleString()}</span>
                </div>
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-gold hover:bg-gold-dark text-black font-bold py-3 rounded-xl transition-all hover:scale-105 uppercase tracking-wider text-sm"
              >
                Place Order
              </button>
              <p className="text-gray-500 text-xs text-center mt-3">
                🔒 Secure & Safe Checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
