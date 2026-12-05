
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const loginUser = (e) => {
    e.preventDefault();
    setError("");

    try {
      const accounts = JSON.parse(
        localStorage.getItem("geez-accounts") || "[]"
      );

      const normalizedEmail = email.trim().toLowerCase();

      const account = accounts.find(
        (user) =>
          user.email?.trim().toLowerCase() === normalizedEmail &&
          user.password === password
      );

      if (!account) {
        setError("Incorrect email or password.");
        return;
      }

      const currentUser = {
        id: account.id,
        fullName: account.fullName,
        email: account.email,
        profilePhoto: account.profilePhoto || "",
      };

      localStorage.setItem(
        "geez-current-user",
        JSON.stringify(currentUser)
      );

      window.dispatchEvent(new Event("authUpdated"));

      const redirect = searchParams.get("redirect");

      if (redirect === "/checkout") {
        router.replace("/checkout");
      } else {
        router.replace("/");
      }

    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white">
      <div className="mx-auto max-w-xl">
        <p className="mb-12 text-center text-sm tracking-[0.35em] text-gray-500">
          WEAR YOUR VIBE.
        </p>

        <div className="border border-white/15 bg-[#111] p-8 sm:p-12">
          <h1 className="mb-3 text-3xl font-bold">
            WELCOME BACK
          </h1>

          <p className="mb-10 text-gray-400">
            Log in to your GEEZ account.
          </p>

          <form onSubmit={loginUser}>
            <label className="mb-3 block text-sm tracking-wider text-gray-400">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="mb-7 w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mb-3 block text-sm tracking-wider text-gray-400">
              PASSWORD
            </label>

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-white"
              />
              Show Password
            </label>

            {error && (
              <div className="mt-6 border border-red-900 bg-red-950/40 p-4 text-sm text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="mt-7 w-full bg-white py-5 font-bold tracking-wider text-black transition hover:bg-gray-300"
            >
              LOGIN
            </button>
          </form>

          <p className="mt-10 text-center text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-white underline"
            >
              Create Account
            </Link>
          </p>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="text-sm tracking-widest text-gray-500 transition hover:text-white"
          >
            ← BACK TO SHOP
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading...
      </main>
    }>
      <LoginForm />
    </Suspense>
  );
}
