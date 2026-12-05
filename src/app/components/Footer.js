
export default function Footer() {
  return (
    <footer id="about" className="border-t border-white/10 bg-black px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-[0.3em] text-white">
            GEEZ.
          </h2>

          <p className="mt-3 text-xs text-gray-500">
            Gen Z fashion. Timeless style.
          </p>
        </div>

        <div className="flex gap-6 text-xs text-gray-400">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#shop" className="hover:text-white">Shop</a>
          <a href="mailto:hello@noir.com" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-gray-600">
        © 2026 GEEZ. All rights reserved.
      </div>
    </footer>
  );
}
