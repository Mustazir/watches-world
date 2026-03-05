const FEATURES = [
  {
    icon: "✅",
    title: "100% Authentic Guaranteed",
    desc: "Every timepiece is verified and comes with a certificate of authenticity.",
  },
  {
    icon: " ",
    title: "Free Worldwide Shipping",
    desc: "Complimentary shipping on all orders over $200 to 150+ countries.",
  },
  {
    icon: "🔧",
    title: "2-Year International Warranty",
    desc: "Full manufacturer warranty coverage, honored worldwide.",
  },
  {
    icon: " ",
    title: "30-Day Hassle-Free Returns",
    desc: "Not satisfied? Return within 30 days for a full refund, no questions.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-white/2">
      <div className="max-w-560 mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold tracking-widest text-sm uppercase mb-2">
            Our Promise
          </p>
          <h2 className="font-serif text-4xl font-bold text-white">
            Why Choose ChronoLux
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white/5 border border-white/10 hover:border-gold/40 rounded-2xl p-8 text-center transition-all duration-300 hover:scale-105 hover:bg-gold/5"
            >
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-3">
                {f.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
