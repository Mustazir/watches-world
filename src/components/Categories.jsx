import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/products";

export default function Categories() {
  return (
    <section id="collections" className="py-20 px-4 max-w-560 mx-auto">
      <div className="text-center mb-12">
        <p className="text-gold tracking-widest text-sm uppercase mb-2">
          Shop By Style
        </p>
        <h2 className="font-serif text-4xl font-bold text-white">
          Featured Categories
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((cat) => (
          <Link
            to={`/category/${cat.name}`}
            key={cat.name}
            className="group bg-white/5 border border-white/10 hover:border-gold/50 rounded-xl p-6 text-center transition-all duration-300 hover:bg-gold/5 hover:scale-105 cursor-pointer"
          >
            <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
            <p className="text-gray-500 text-xs mb-3">{cat.desc}</p>
            <span className="text-gold text-xs tracking-wider uppercase group-hover:underline">
              Explore →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
