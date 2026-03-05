import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) { setDone(true); setEmail(""); }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-black via-gray-900 to-black border-y border-gold/20">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-gold tracking-widest text-sm uppercase mb-2">Exclusive Access</p>
        <h2 className="font-serif text-4xl font-bold text-white mb-4">Join the ChronoLux Inner Circle</h2>
        <p className="text-gray-400 mb-8">Get exclusive deals, new arrivals & watch care tips delivered to your inbox.</p>
        {done ? (
          <p className="text-gold text-lg font-semibold">✅ Welcome to the Inner Circle!</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-white/5 border border-white/20 text-white placeholder-gray-500 px-5 py-3 rounded focus:outline-none focus:border-gold transition-colors"
              required
            />
            <button type="submit" className="bg-gold hover:bg-gold-dark text-black font-bold px-8 py-3 rounded transition-all duration-300 hover:scale-105 uppercase tracking-wider text-sm">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}