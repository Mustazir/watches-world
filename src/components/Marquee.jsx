import data from "../data/chronolux-data.json";

const BRANDS = data.brands;

export default function Marquee() {
  const doubled = [...BRANDS, ...BRANDS];
  return (
    <div className="bg-gold/10 border-y border-gold/20 py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((brand, i) => (
          <span key={i} className="inline-flex items-center mx-10 text-gold font-serif font-semibold tracking-widest text-lg uppercase">
            {brand.name}
            <span className="ml-10 text-gold/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}