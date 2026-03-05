import { TESTIMONIALS } from "../data/products";

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-white/2">
      <div className="max-w-560 mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold tracking-widest text-sm uppercase mb-2">
            Happy Customers
          </p>
          <h2 className="font-serif text-4xl font-bold text-white">
            What They Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white/5 border border-white/10 hover:border-gold/40 rounded-2xl p-6 transition-all duration-300 hover:scale-105"
            >
              <div className="flex mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-gold text-sm">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">
                "{t.text}"
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-gray-500 text-xs">{t.location}</p>
                <p className="text-gold text-xs mt-1">Purchased: {t.watch}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
