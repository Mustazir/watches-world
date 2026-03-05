import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    id: 1,
    image: "https://imageengine.victorinox.com/transform/0a5ce129-2680-4c9b-bf6e-9e2a5d564511/WAT_241946_241950_G_1-jpg?io=transform%3Afill%2Cwidth%3A1920%2Cheight%3A1040&quality=100",
    label: "New Collection 2025",
    headline: "Time Is Your Most",
    headlineGold: "Valuable Asset",
    subtext: "Explore premium timepieces from the world's finest watchmakers. Precision crafted for those who demand the extraordinary.",
    cta1: { label: "Shop Now", to: "/products" },
    cta2: { label: "View Offers", to: "/offers" },
    align: "left",
  },
  {
    id: 2,
    image: "https://www.trendystraps.com/cdn/shop/articles/best-black-metal-apple-watch-band-hero-banner-1500x1000.jpg_1_746f7c87-a963-42dd-b014-f358c813d16e.jpg?v=1771005875&width=1100",
    label: "Smart Luxury",
    headline: "Crafted for the",
    headlineGold: "Extraordinary",
    subtext: "Where cutting-edge technology meets timeless elegance. The future of horology is here.",
    cta1: { label: "Explore Smartwatches", to: "/category/Smartwatch" },
    cta2: { label: "All Collections", to: "/products" },
    align: "right",
  },
  {
    id: 3,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeDHF8DvTaKz2Ejp3xzV3JlbznzjsxRnhAlA&s",
    label: "Swiss Precision",
    headline: "Every Second",
    headlineGold: "Tells Your Story",
    subtext: "Discover our curated selection of authentic Swiss timepieces. Worn by legends, crafted for you.",
    cta1: { label: "Discover Luxury", to: "/category/Luxury" },
    cta2: { label: "View Brands", to: "/brand/Rolex" },
    align: "center",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("next");
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const DURATION = 5000;

  const goTo = useCallback((index, dir = "next") => {
    if (animating || index === current) return;
    setDirection(dir);
    setPrev(current);
    setAnimating(true);
    setCurrent(index);
    setProgress(0);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 800);
  }, [animating, current]);

  const goNext = useCallback(() => goTo((current + 1) % SLIDES.length, "next"), [current, goTo]);
  const goPrev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length, "prev"), [current, goTo]);

  // Auto-play
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(goNext, DURATION);
    return () => clearInterval(interval);
  }, [goNext, paused]);

  // Progress bar
  useEffect(() => {
    if (paused) return;
    setProgress(0);
    const start = Date.now();
    const raf = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [current, paused]);

  const slide = SLIDES[current];
  const alignClass = slide.align === "left" ? "items-start text-left" : slide.align === "right" ? "items-end text-right" : "items-center text-center";
  const contentAlign = slide.align === "left" ? "mr-auto" : slide.align === "right" ? "ml-auto" : "mx-auto";

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "100svh", minHeight: "500px" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Slides ── */}
      {SLIDES.map((s, i) => {
        const isActive  = i === current;
        const isPrev    = i === prev;
        const isNext    = !isActive && !isPrev;

        let transform = "translateX(100%)";
        if (isActive) transform = "translateX(0%)";
        if (isPrev)   transform = direction === "next" ? "translateX(-100%)" : "translateX(100%)";
        if (isNext && direction === "next")  transform = "translateX(100%)";
        if (isNext && direction === "prev")  transform = "translateX(-100%)";

        return (
          <div
            key={s.id}
            className="absolute inset-0 w-full h-full"
            style={{
              transform,
              transition: animating ? "transform 0.8s cubic-bezier(0.77,0,0.18,1)" : "none",
              zIndex: isActive ? 2 : isPrev ? 1 : 0,
            }}
          >
            {/* Image — same size all screens, full width mobile */}
            <img
              src={s.image}
              alt={s.label}
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{ display: "block" }}
              onError={(e) => { e.target.style.background = "#111"; e.target.style.display = "none"; }}
            />

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/30" />

            {/* Colored tint based on slide */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-950/30 via-transparent to-transparent" />
          </div>
        );
      })}

      {/* ── Content ── */}
      <div className={`relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-16 lg:px-24 ${alignClass}`}>
        <div className={`max-w-2xl ${contentAlign}`}>
          {/* Label pill */}
          <div
            key={`label-${current}`}
            className="inline-flex items-center gap-2 mb-4"
            style={{ animation: "fadeSlideUp 0.7s 0.1s both" }}
          >
            <span className="w-6 h-px bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-medium">{slide.label}</span>
            <span className="w-6 h-px bg-gold" />
          </div>

          {/* Headline */}
          <h1
            key={`h1-${current}`}
            className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-4"
            style={{ animation: "fadeSlideUp 0.7s 0.25s both" }}
          >
            {slide.headline}
            <br />
            <span className="text-gold">{slide.headlineGold}</span>
          </h1>

          {/* Subtext */}
          <p
            key={`sub-${current}`}
            className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-xl"
            style={{ animation: "fadeSlideUp 0.7s 0.4s both" }}
          >
            {slide.subtext}
          </p>

          {/* CTAs */}
          <div
            key={`cta-${current}`}
            className="flex flex-wrap gap-4"
            style={{ animation: "fadeSlideUp 0.7s 0.55s both" }}
          >
            <Link
              to={slide.cta1.to}
              className="bg-gold hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 tracking-wider uppercase text-sm shadow-lg shadow-gold/30"
            >
              {slide.cta1.label}
            </Link>
            <Link
              to={slide.cta2.to}
              className="border-2 border-white/40 hover:border-gold text-white hover:text-gold font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 tracking-wider uppercase text-sm backdrop-blur-sm"
            >
              {slide.cta2.label}
            </Link>
          </div>
        </div>
      </div>

      {/* ── Slide counter ── */}
      <div className="absolute top-24 right-6 md:right-12 z-10 text-right">
        <span className="font-serif text-5xl font-bold text-white/20 leading-none">
          {String(current + 1).padStart(2, "0")}
        </span>
        <div className="text-gray-500 text-xs mt-1">/ {String(SLIDES.length).padStart(2, "0")}</div>
      </div>

      {/* ── Arrow buttons ── */}
      <button
        onClick={goPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/40 hover:bg-gold/30 border border-white/10 hover:border-gold/50 flex items-center justify-center text-white hover:text-gold transition-all duration-300 hover:scale-110 backdrop-blur-sm"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-black/40 hover:bg-gold/30 border border-white/10 hover:border-gold/50 flex items-center justify-center text-white hover:text-gold transition-all duration-300 hover:scale-110 backdrop-blur-sm"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ── Vertical dot nav (right side) ── */}
      <div className="absolute right-4 md:right-8 bottom-1/3 z-10 flex flex-col gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? "next" : "prev")}
            className="group relative flex items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-500 ${i === current ? "w-1 h-8 bg-gold" : "w-1 h-3 bg-white/30 hover:bg-white/60"}`}
            />
          </button>
        ))}
      </div>

      {/* ── Bottom progress bars ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex">
        {SLIDES.map((_, i) => (
          <div key={i} className="flex-1 h-0.5 bg-white/10 relative overflow-hidden">
            {i === current && (
              <div
                className="absolute inset-y-0 left-0 bg-gold transition-none"
                style={{ width: `${progress}%` }}
              />
            )}
            {i < current && <div className="absolute inset-0 bg-gold/60" />}
          </div>
        ))}
      </div>

      {/* ── Slide thumbnails strip (desktop only) ── */}
      <div className="absolute bottom-6 left-6 md:left-16 z-10 hidden md:flex gap-3">
        {SLIDES.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? "next" : "prev")}
            className={`relative overflow-hidden rounded-xl transition-all duration-300 flex-shrink-0 ${i === current ? "ring-2 ring-gold scale-105 opacity-100" : "opacity-40 hover:opacity-70 hover:scale-105"}`}
            style={{ width: 72, height: 48 }}
          >
            <img src={s.image} alt={s.label} className="w-full h-full object-cover" />
            <div className={`absolute inset-0 bg-black/40 ${i === current ? "hidden" : ""}`} />
          </button>
        ))}
      </div>

      {/* ── Keyframe styles ── */}
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}