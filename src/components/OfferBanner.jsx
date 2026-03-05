import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function getTimeLeft() {
  const target = new Date();
  target.setDate(target.getDate() + 3);
  target.setHours(23, 59, 59);
  const diff = Math.max(target - new Date(), 0);
  return {
    days:  Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins:  Math.floor((diff / (1000 * 60)) % 60),
    secs:  Math.floor((diff / 1000) % 60),
  };
}

export default function OfferBanner() {
  const [time, setTime] = useState(getTimeLeft());
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section className="bg-gold py-16 px-4 text-center">
      <p className="text-black/60 tracking-[0.4em] text-sm uppercase mb-2">Limited Time</p>
      <h2 className="font-serif text-4xl md:text-5xl font-bold text-black mb-3">MEGA SALE</h2>
      <p className="text-black/80 text-xl font-semibold mb-8">Up to 40% OFF on Selected Models</p>

      <div className="flex justify-center gap-4 mb-8">
        {[["Days", time.days], ["Hours", time.hours], ["Mins", time.mins], ["Secs", time.secs]].map(([label, val]) => (
          <div key={label} className="bg-black/20 rounded-xl px-5 py-4 min-w-[70px]">
            <div className="text-3xl font-bold text-black font-mono">{pad(val)}</div>
            <div className="text-xs text-black/70 uppercase tracking-wider mt-1">{label}</div>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/offers")}
        className="bg-black hover:bg-gray-900 text-gold font-bold px-10 py-4 rounded-xl transition-all duration-300 hover:scale-105 tracking-wider uppercase text-sm"
      >
        Grab the Deal →
      </button>
    </section>
  );
}