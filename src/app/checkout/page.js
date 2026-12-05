
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  useEffect(() => {
    const currentUser = localStorage.getItem("geez-current-user");

    if (!currentUser) {
      router.replace("/login?redirect=/checkout");
      return;
    }

    try {
      const user = JSON.parse(currentUser);

      setCustomer((previous) => ({
        ...previous,
        fullName: user.fullName || "",
        email: user.email || "",
      }));

      const savedCart = JSON.parse(
        localStorage.getItem("gz-cart") || "[]"
      );

      setCart(Array.isArray(savedCart) ? savedCart : []);
    } catch (error) {
      console.error("Checkout loading error:", error);
      setCart([]);
    }

    setIsLoading(false);
  }, [router]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentUser = localStorage.getItem("geez-current-user");

    if (!currentUser) {
      router.replace("/login?redirect=/checkout");
      return;
    }

    if (cart.length === 0) {
      alert("Your shopping bag is empty!");
      return;
    }

    setOrderTotal(total);

    localStorage.setItem("gz-cart", JSON.stringify([]));

    setCart([]);

    window.dispatchEvent(new Event("cartUpdated"));

    setOrderPlaced(true);
  };

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] text-white">
        Checking your account...
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] px-6 text-white">
        <div className="w-full max-w-lg border border-white/10 bg-[#111] p-10 text-center">
          <div className="mb-6 text-5xl">✓</div>

          <p className="mb-3 text-xs tracking-[0.4em] text-gray-500">
            GEEZ
          </p>

          <h1 className="mb-4 text-3xl font-semibold">
            Order Confirmed!
          </h1>

          <p className="mb-6 text-sm leading-7 text-gray-400">
            Thank you for shopping with GEEZ.
            Your order has been placed successfully.
          </p>

          <div className="mb-8 border-y border-white/10 py-5">
            <p className="text-sm text-gray-400">Order Total</p>

            <p className="mt-2 text-2xl font-semibold">
              ₱{orderTotal.toFixed(2)}
            </p>
          </div>

          <a
            href="/"
            className="block w-full bg-white py-4 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-gray-300"
          >
            Continue Shopping
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-12 text-white">
      <div className="mx-auto mb-12 max-w-6xl">
        <a href="/" className="text-2xl font-bold tracking-[0.3em]">
          GEEZ.
        </a>

        <p className="mt-3 text-xs tracking-[0.3em] text-gray-500">
          CHECKOUT
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="mx-auto max-w-2xl py-20 text-center">
          <h1 className="mb-4 text-3xl font-semibold">
            Your bag is empty
          </h1>

          <p className="mb-8 text-gray-400">
            Add some pieces to your bag before checking out.
          </p>

          <a
            href="/"
            className="inline-block bg-white px-8 py-4 text-xs font-bold uppercase tracking-widest text-black hover:bg-gray-300"
          >
            Explore Collection
          </a>
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <section>
            <h1 className="mb-8 text-3xl font-semibold">
              Delivery Information
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={customer.fullName}
                  onChange={handleChange}
                  required
                  className="w-full border border-white/10 bg-[#151515] p-4 text-white outline-none focus:border-white"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-white/10 bg-[#151515] p-4 text-white outline-none focus:border-white"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-white/10 bg-[#151515] p-4 text-white outline-none focus:border-white"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  Complete Address
                </label>

                <textarea
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full border border-white/10 bg-[#151515] p-4 text-white outline-none focus:border-white"
                  placeholder="House number, street, barangay"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={handleChange}
                    required
                    className="w-full border border-white/10 bg-[#151515] p-4 text-white outline-none focus:border-white"
                    placeholder="City"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Postal Code
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={customer.postalCode}
                    onChange={handleChange}
                    required
                    className="w-full border border-white/10 bg-[#151515] p-4 text-white outline-none focus:border-white"
                    placeholder="Postal code"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white py-5 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-gray-300"
              >
                Place Order
              </button>
            </form>
          </section>

          <section className="h-fit border border-white/10 bg-[#111] p-6">
            <h2 className="mb-8 text-xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item.cartKey || item.id}
                  className="flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm font-medium">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-xs text-gray-400">
                      Size: {item.size || "Not selected"}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-2 text-sm">
                      ₱{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Subtotal</span>
                <span>₱{total.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-400">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-5 text-lg font-semibold">
                <span>Total</span>
                <span>₱{total.toFixed(2)}</span>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
