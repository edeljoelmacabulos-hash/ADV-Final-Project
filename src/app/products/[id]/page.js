
"use client";

import { useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import products from "../../data/products";

function ProductDetailsContent() {
  const params = useParams();
  const router = useRouter();

  const product = products.find(
    (item) => String(item.id) === String(params.id)
  );

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const sizes = ["XS", "S", "M", "L", "XL"];

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#080808] text-white">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <Link href="/" className="mt-5 underline">
          Back to Shop
        </Link>
      </main>
    );
  }

  const addToBag = () => {
    let savedCart = [];

    try {
      savedCart = JSON.parse(
        localStorage.getItem("gz-cart") || "[]"
      );

      if (!Array.isArray(savedCart)) {
        savedCart = [];
      }
    } catch {
      savedCart = [];
    }

    const cartKey = `${product.id}-${selectedSize}`;

    const existingItem = savedCart.find(
      (item) => item.cartKey === cartKey
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = savedCart.map((item) =>
        item.cartKey === cartKey
          ? {
              ...item,
              quantity: item.quantity + quantity,
            }
          : item
      );
    } else {
      updatedCart = [
        ...savedCart,
        {
          ...product,
          cartKey,
          size: selectedSize,
          quantity,
        },
      ];
    }

    localStorage.setItem(
      "gz-cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Product added to your bag!");

    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      <nav className="flex items-center justify-between border-b border-white/10 px-6 py-6 md:px-12">
        <Link
          href="/"
          className="text-3xl font-black tracking-tighter"
        >
          GEEZ
        </Link>

        <Link
          href="/"
          className="text-xs uppercase tracking-widest text-gray-400 transition hover:text-white"
        >
          ← Back to Shop
        </Link>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:grid-cols-2 md:px-12 md:py-20">

        <div className="overflow-hidden bg-[#181818]">
          <img
            src={product.image}
            alt={product.name}
            className="h-[500px] w-full object-cover md:h-[650px]"
          />
        </div>

        <div className="flex flex-col justify-center">

          <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
            {product.category}
          </p>

          <h1 className="mt-4 text-4xl font-bold uppercase tracking-tight md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 text-2xl text-gray-300">
            ₱{Number(product.price).toFixed(2)}
          </p>

          <div className="my-8 border-t border-white/10" />

          <h2 className="text-sm font-semibold uppercase tracking-widest">
            Product Description
          </h2>

          <p className="mt-3 leading-7 text-gray-400">
            {product.description ||
              "Designed for everyday style. Express your personality and wear your vibe with GEEZ."}
          </p>

          <div className="mt-8">
            <div className="flex justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-widest">
                Select Size
              </h2>

              <span className="text-sm text-gray-500">
                {selectedSize}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`h-12 w-12 border text-sm transition ${
                    selectedSize === size
                      ? "border-white bg-white text-black"
                      : "border-white/20 text-white hover:border-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-widest">
              Quantity
            </h2>

            <div className="mt-4 flex w-fit items-center border border-white/20">
              <button
                onClick={() =>
                  setQuantity(Math.max(1, quantity - 1))
                }
                className="px-5 py-3 transition hover:bg-white hover:text-black"
              >
                −
              </button>

              <span className="px-5">
                {quantity}
              </span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-5 py-3 transition hover:bg-white hover:text-black"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={addToBag}
            className="mt-10 w-full bg-white py-5 text-sm font-bold uppercase tracking-widest text-black transition hover:bg-gray-300"
          >
            Add to Bag — ₱
            {(product.price * quantity).toFixed(2)}
          </button>

          <p className="mt-5 text-center text-xs tracking-widest text-gray-500">
            WEAR YOUR VIBE.
          </p>

        </div>
      </section>
    </main>
  );
}

export default function ProductDetails() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#080808] text-white">
          <p className="text-sm uppercase tracking-widest">
            Loading product details...
          </p>
        </main>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
