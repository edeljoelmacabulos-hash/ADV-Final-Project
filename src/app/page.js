
"use client";

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import products from "./data/products";

export default function Home() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = JSON.parse(
          localStorage.getItem("gz-cart") || "[]"
        );

        const validCart = Array.isArray(savedCart)
          ? savedCart
          : [];

        console.log("HOMEPAGE LOADED CART:", validCart);

        setCart(validCart);
      } catch (error) {
        console.error("ERROR LOADING CART:", error);
        setCart([]);
      }

      setCartLoaded(true);
    };

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const addToCart = (product) => {
    const cartKey =
      product.cartKey || `${product.id}-default`;

    const existingItem = cart.find(
      (item) => item.cartKey === cartKey
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((item) =>
        item.cartKey === cartKey
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        {
          ...product,
          cartKey,
          quantity: 1,
        },
      ];
    }

    setCart(updatedCart);

    localStorage.setItem(
      "gz-cart",
      JSON.stringify(updatedCart)
    );

    setIsCartOpen(true);
  };

  const updateQuantity = (cartKey, amount) => {
    const updatedCart = cart
      .map((item) =>
        item.cartKey === cartKey
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);

    localStorage.setItem(
      "gz-cart",
      JSON.stringify(updatedCart)
    );
  };

  const removeFromCart = (cartKey) => {
    const updatedCart = cart.filter(
      (item) => item.cartKey !== cartKey
    );

    setCart(updatedCart);

    localStorage.setItem(
      "gz-cart",
      JSON.stringify(updatedCart)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main
      id="home"
      className="min-h-screen bg-[#080808]"
    >
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <Hero />

      <ProductGrid
        products={products}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onAddToCart={addToCart}
      />

      <Footer />

      {cartLoaded && (
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
        />
      )}
    </main>
  );
}
