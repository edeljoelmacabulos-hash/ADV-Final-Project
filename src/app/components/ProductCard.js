
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="group">
      <Link href={`/products/${product.id}`}>
        <div className="relative cursor-pointer overflow-hidden bg-[#181818]">
          <img
            src={product.image}
            alt={product.name}
            className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
        </div>
      </Link>

      <div className="flex items-start justify-between gap-3 pt-4">
        <Link
          href={`/products/${product.id}`}
          className="flex-1"
        >
          <p className="text-xs uppercase tracking-widest text-gray-500">
            {product.category}
          </p>

          <h3 className="mt-2 text-sm font-medium text-white hover:text-gray-400">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-300">
          ₱{Number(product.price).toFixed(2)}
        </p>
      </div>

      <Link
        href={`/products/${product.id}`}
        className="mt-4 block w-full bg-white py-3 text-center text-xs font-bold uppercase tracking-widest text-black transition hover:bg-gray-300"
      >
        View Product +
      </Link>
    </div>
  );
}
