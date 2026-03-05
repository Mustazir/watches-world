import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/20 pt-16 pb-8 px-4">
      <div className="max-w-560 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif text-2xl text-gold font-bold mb-4">
              ChronoLux
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted destination for premium, authentic timepieces from
              the world's finest watchmakers. Luxury delivered to your door.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase text-sm mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                "Home",
                "Collections",
                "New Arrivals",
                "Best Sellers",
                "Brands",
              ].map((l) => (
                <li key={l}>
                  <Link
                    to="/"
                    className="text-gray-400 hover:text-gold transition-colors text-sm"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase text-sm mb-4">
              Customer Service
            </h4>
            <ul className="space-y-2">
              {[
                "FAQ",
                "Shipping Policy",
                "Return Policy",
                "Warranty Info",
                "Track Order",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-gold transition-colors text-sm"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase text-sm mb-4">
              Contact Us
            </h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>📧 support@chronolux.com</p>
              <p>📞 +1 (800) 246-8679</p>
              <p>📍 Fifth Avenue, New York, NY 10001</p>
              <p>🕐 Mon–Sat: 9AM – 6PM EST</p>
            </div>
            <div className="flex gap-4 mt-4">
              {["📘", "📸", "🐦", "▶️"].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 bg-white/5 hover:bg-gold/20 border border-white/10 hover:border-gold/40 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                >
                  <span className="text-sm">{icon}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Icons */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 ChronoLux. All rights reserved.
          </p>
          <div className="flex gap-3 items-center">
            <span className="text-gray-500 text-xs mr-2">We Accept:</span>
            {["💳 Visa", "💳 Mastercard", "🅿️ PayPal", "💰 Stripe"].map((p) => (
              <span
                key={p}
                className="bg-white/5 border border-white/10 text-gray-400 text-xs px-3 py-1 rounded"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
