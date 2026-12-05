
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const registerUser = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      const accounts = JSON.parse(
        localStorage.getItem("geez-accounts") || "[]"
      );

      const normalizedEmail = email.trim().toLowerCase();

      const existingAccount = accounts.find(
        (account) =>
          account.email?.trim().toLowerCase() === normalizedEmail
      );

      if (existingAccount) {
        if (existingAccount.password) {
          setError("This email is already registered.");
          return;
        }

        existingAccount.fullName = fullName.trim();
        existingAccount.password = password;

        localStorage.setItem(
          "geez-accounts",
          JSON.stringify(accounts)
        );

        alert("Your account has been updated!");
        router.push("/login");
        return;
      }

      const newAccount = {
        id: Date.now(),
        fullName: fullName.trim(),
        email: normalizedEmail,
        password: password,
        profilePhoto: "",
      };

      accounts.push(newAccount);

      localStorage.setItem(
        "geez-accounts",
        JSON.stringify(accounts)
      );

      alert("Your GEEZ account has been created!");
      router.push("/login");
    } catch (error) {
      console.error(error);
      setError("Unable to save your account. Please try again.");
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
            CREATE ACCOUNT
          </h1>

          <p className="mb-10 text-gray-400">
            Join the GEEZ community.
          </p>

          <form onSubmit={registerUser}>
            <label className="mb-2 block text-sm text-gray-400">
              FULL NAME
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="mb-6 w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mb-2 block text-sm text-gray-400">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="mb-6 w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mb-2 block text-sm text-gray-400">
              PASSWORD
            </label>

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
              className="mb-5 w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mb-2 block text-sm text-gray-400">
              CONFIRM PASSWORD
            </label>

            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
              className="w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="h-4 w-4 accent-white"
              />
              Show Password
            </label>

            {error && (
              <p className="mt-5 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-7 w-full bg-white py-5 font-bold tracking-wider text-black transition hover:bg-gray-300"
            >
              CREATE ACCOUNT
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link href="/login" className="text-white underline">
              Login
            </Link>
          </p>

          <div className="mt-8 text-center">
            <Link href="/" className="text-sm text-gray-500 hover:text-white">
              ← BACK TO SHOP
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
