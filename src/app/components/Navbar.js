
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar({ cartCount, onCartClick }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = () => {
      try {
        const savedUser = JSON.parse(
          localStorage.getItem("geez-current-user") || "null"
        );

        setUser(savedUser);
      } catch {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("authUpdated", loadUser);

    return () => {
      window.removeEventListener("authUpdated", loadUser);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link
          href="/"
          className="text-2xl font-bold tracking-[0.3em] text-white"
        >
          GEEZ.
        </Link>

        <div className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="/#home" className="transition hover:text-white">
            Home
          </a>

          <a href="/#shop" className="transition hover:text-white">
            Shop
          </a>

          <a href="/#about" className="transition hover:text-white">
            About
          </a>
        </div>

        <div className="flex items-center gap-3">

          {user ? (
            <Link
              href="/account"
              className="border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white hover:text-black"
            >
              My Account
            </Link>
          ) : (
            <Link
              href="/login"
              className="border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white hover:text-black"
            >
              Account
            </Link>
          )}

          <button
            onClick={onCartClick}
            className="border border-white/20 px-4 py-2 text-sm text-white transition hover:bg-white hover:text-black"
          >
            Bag ({cartCount})
          </button>

        </div>
      </div>
    </nav>
  );
}
