
import ProductCard from "./ProductCard";

const categories = [
  "All",
  "Jackets",
  "Shirts",
  "Dresses",
  "Pants",
  "Shoes",
  "Accessories",
];

export default function ProductGrid({
  products,
  selectedCategory,
  onCategoryChange,
  onAddToCart,
}) {
  const filteredProducts = Array.isArray(products)
  ? selectedCategory === "All"
    ? products
    : products.filter(
        (product) => product.category === selectedCategory
      )
  : [];

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
          Curated For You
        </p>

        <h2 className="mt-4 text-4xl font-light text-white">
          Our Collection
        </h2>

        <p className="mt-4 text-sm text-gray-400">
          Discover your next favorite outfit.
        </p>
      </div>

      <div className="mb-12 flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`border px-5 py-2 text-xs uppercase tracking-widest transition ${
              selectedCategory === category
                ? "border-white bg-white text-black"
                : "border-white/20 text-gray-400 hover:border-white hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="py-12 text-center text-gray-400">
          No products found.
        </p>
      )}
    </section>
  );
}
