
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("");
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("geez-current-user") || "null"
      );

      if (!savedUser) {
        window.location.replace("/login");
        return;
      }

      setUser(savedUser);
      setFullName(savedUser.fullName || "");
      setEmail(savedUser.email || "");
      setProfilePhoto(savedUser.profilePhoto || "");
      setLoading(false);
    } catch (error) {
      console.error("Account loading error:", error);
      window.location.replace("/login");
    }
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please choose an image smaller than 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setProfilePhoto(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const saveChanges = () => {
    if (!user) return;

    try {
      const accounts = JSON.parse(
        localStorage.getItem("geez-accounts") || "[]"
      );

      const updatedUser = {
        ...user,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        profilePhoto,
      };

      const updatedAccounts = accounts.map((account) =>
        account.id === user.id
          ? {
              ...account,
              fullName: updatedUser.fullName,
              email: updatedUser.email,
              profilePhoto,
            }
          : account
      );

      localStorage.setItem(
        "geez-accounts",
        JSON.stringify(updatedAccounts)
      );

      localStorage.setItem(
        "geez-current-user",
        JSON.stringify(updatedUser)
      );

      setUser(updatedUser);
      window.dispatchEvent(new Event("authUpdated"));

      alert("Your account has been updated!");
    } catch (error) {
      console.error("Save error:", error);
      alert("Unable to save your changes.");
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem("geez-current-user");
      window.dispatchEvent(new Event("authUpdated"));
      window.location.href = "/";
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to log out. Please try again.");
    }
  };

  if (loading || !user) {
    return (
      <main className="min-h-screen bg-black text-white" />
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-black tracking-[0.3em]"
          >
            GEEZ.
          </Link>

          <Link
            href="/"
            className="border border-white/30 px-5 py-3 text-xs font-bold tracking-widest hover:bg-white hover:text-black"
          >
            ← BACK TO SHOP
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h1 className="mb-10 text-3xl font-bold">
          MY ACCOUNT
        </h1>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="border border-white/15 bg-[#111] p-8">
            <div className="flex flex-col items-center text-center">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="h-32 w-32 rounded-full border border-white/20 object-cover"
                />
              ) : (
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-gray-800 text-4xl">
                  {fullName.charAt(0).toUpperCase()}
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 border border-white/30 px-5 py-3 text-xs tracking-widest hover:bg-white hover:text-black"
              >
                CHANGE PHOTO
              </button>

              <h2 className="mt-6 text-xl font-bold">
                {fullName}
              </h2>

              <p className="mt-2 break-all text-sm text-gray-400">
                {email}
              </p>

              <button
                type="button"
                onClick={logout}
                className="mt-10 w-full bg-white py-4 text-sm font-bold tracking-widest text-black hover:bg-gray-300"
              >
                LOG OUT
              </button>
            </div>
          </div>

          <div className="border border-white/15 bg-[#111] p-8 md:col-span-2">
            <h2 className="mb-8 text-xl font-bold">
              PERSONAL INFORMATION
            </h2>

            <label className="mb-3 block text-sm text-gray-400">
              FULL NAME
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mb-7 w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <label className="mb-3 block text-sm text-gray-400">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mb-8 w-full border border-white/20 bg-black px-5 py-4 text-white outline-none focus:border-white"
            />

            <button
              type="button"
              onClick={saveChanges}
              className="bg-white px-8 py-4 text-sm font-bold tracking-widest text-black hover:bg-gray-300"
            >
              SAVE CHANGES
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
