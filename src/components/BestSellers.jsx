import { ALL_PRODUCTS } from "../data/products";
import ProductCard from "./ProductCard";

export default function BestSellers({ addToCart, toggleWishlist, wishlist }) {
  const products = ALL_PRODUCTS.filter((p) => p.badge === "BESTSELLER");
  return (
    <section className="py-20 px-4 max-w-560 mx-auto">
      <div className="text-center mb-12">
        <p className="text-gold tracking-widest text-sm uppercase mb-2">
          Customer Favorites
        </p>
        <h2 className="font-serif text-4xl font-bold text-white">
          Best Sellers
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        ))}
      </div>
    </section>
  );
}
