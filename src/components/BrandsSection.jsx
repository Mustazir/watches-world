import { Link } from "react-router-dom";
import { BRAND_OBJECTS } from "../data/products";

export default function BrandsSection() {
  return (
    <section className="py-20 px-4 bg-white/2">
      <div className="max-w-560 mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold tracking-widest text-sm uppercase mb-2">
            World Class
          </p>
          <h2 className="font-serif text-4xl font-bold text-white">
            Shop by Brand
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {BRAND_OBJECTS.map((brand) => (
            <Link
              key={brand.name}
              to={`/brand/${brand.name}`}
              className="group bg-white/5 border border-white/10 hover:border-gold/40 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:bg-gold/5 min-h-[100px]"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-8 object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300 filter invert"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <span className="text-gray-400 group-hover:text-gold text-xs tracking-widest uppercase transition-colors">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
