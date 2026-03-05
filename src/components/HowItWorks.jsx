const STEPS = [
  {
    icon: "🔍",
    step: "01",
    title: "Browse Collection",
    desc: "Explore thousands of premium timepieces across all categories and brands.",
  },
  {
    icon: "🔒",
    step: "02",
    title: "Secure Checkout",
    desc: "Place your order with our encrypted, multi-payment secure checkout.",
  },
  {
    icon: "  ",
    step: "03",
    title: "Fast Delivery",
    desc: "Your watch is carefully packed and delivered to your door within 3–7 days.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 max-w-560 mx-auto">
      <div className="text-center mb-12">
        <p className="text-gold tracking-widest text-sm uppercase mb-2">
          Simple Process
        </p>
        <h2 className="font-serif text-4xl font-bold text-white">
          How It Works
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        {STEPS.map((s, i) => (
          <div key={s.step} className="text-center relative">
            {i < STEPS.length - 1 && (
              <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gold/20 z-0" />
            )}
            <div className="relative z-10 w-24 h-24 rounded-full bg-gold/10 border border-gold/30 flex flex-col items-center justify-center mx-auto mb-6">
              <span className="text-3xl">{s.icon}</span>
            </div>
            <p className="text-gold text-xs tracking-widest uppercase mb-2">
              Step {s.step}
            </p>
            <h3 className="text-white font-semibold text-xl mb-3">{s.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
