import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const STATUS_COLORS = {
  Confirmed: "bg-green-900/30 text-green-400 border-green-500/30",
  Processing: "bg-blue-900/30 text-blue-400 border-blue-500/30",
  Shipped: "bg-yellow-900/30 text-yellow-400 border-yellow-500/30",
  Delivered: "bg-gold/20 text-gold border-gold/30",
};

export default function OrdersPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const orders = JSON.parse(localStorage.getItem("cl_orders") || "[]").filter(
    (o) => o.userId === user.id,
  );

  if (orders.length === 0)
    return (
      <div className="pt-32 min-h-screen text-center px-4">
        <div className="text-8xl mb-6"> </div>
        <h2 className="font-serif text-3xl text-white mb-4">No orders yet</h2>
        <p className="text-gray-400 mb-8">
          You haven't placed any orders. Start exploring our collection!
        </p>
        <Link
          to="/products"
          className="bg-gold hover:bg-gold-dark text-black font-bold px-10 py-3 rounded-xl transition-all hover:scale-105 uppercase text-sm"
        >
          Shop Now
        </Link>
      </div>
    );

  return (
    <div className="pt-24 min-h-screen pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl font-bold text-white mb-2">
          My Orders
        </h1>
        <p className="text-gray-400 mb-8">
          {orders.length} order{orders.length !== 1 ? "s" : ""} placed
        </p>

        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-gold/30 transition-all"
            >
              {/* Order header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-gold text-sm font-mono font-bold">
                    {order.id}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">
                    Placed on {order.date}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${STATUS_COLORS[order.status] || STATUS_COLORS.Confirmed}`}
                  >
                    {order.status}
                  </span>
                  <span className="text-gold font-bold text-lg">
                    ${order.total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2 mb-4">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-black/30 rounded-xl p-3"
                  >
                    <span className="text-2xl">⌚</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">
                        {item.brand} {item.model}
                      </p>
                      <p className="text-gray-400 text-xs">
                        Qty: {item.qty} × $
                        {(item.salePrice || item.price).toLocaleString()}
                      </p>
                    </div>
                    <button
                      onClick={() => navigate(`/product/${item.id}`)}
                      className="text-gold hover:underline text-xs flex-shrink-0"
                    >
                      View →
                    </button>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex flex-wrap gap-4 text-xs text-gray-400 border-t border-white/10 pt-4">
                <span>📍 {order.address}</span>
                <span>📞 {order.phone}</span>
                <span>
                  💳{" "}
                  {order.payMethod === "cod"
                    ? "Cash on Delivery"
                    : order.payMethod.charAt(0).toUpperCase() +
                      order.payMethod.slice(1)}
                </span>
                {order.txn !== "COD" && <span>🧾 TxID: {order.txn}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
