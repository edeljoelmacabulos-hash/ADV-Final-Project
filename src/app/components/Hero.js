
export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[570px] items-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.25)), url('/images/bgphoto.jpg')",
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24">
        <p className="mb-5 text-xs uppercase tracking-[0.4em] text-gray-300">
          A Gen Z Collections
        </p>

        <h1 className="max-w-2xl text-5xl font-light leading-tight text-white md:text-7xl">
          Your style. Your RULES.
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-gray-300">
          Discover timeless pieces designed for modern living, be yourself and wear whatever you love.
        </p>

        <a
          href="#shop"
          className="mt-9 inline-block bg-white px-9 py-4 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-gray-300"
        >
          Explore Collection
        </a>
      </div>
    </section>
  );
}
