export default function Hero() {
  return (
    <section className="px-6 md:px-12 py-24 md:py-32 text-center bg-[#F5F0E6]">

      <p className="text-[#8A713D] uppercase tracking-[0.3em] text-sm mb-5">
        A Celebration of Indian Heritage
      </p>

      <h1 className="text-4xl md:text-6xl font-bold text-[#641B2B] mb-6 leading-tight">
        Discover the Living
        <br />
        Heritage of India
      </h1>

      <p className="text-base md:text-xl text-[#5B5149] max-w-2xl mx-auto mb-10">
        Explore timeless art, rich traditions and the stories behind
        India's cultural legacy.
      </p>

      <a
        href="/explore"
        className="inline-block bg-[#641B2B] text-white px-8 py-3 rounded hover:bg-[#4B1420] transition"
      >
        Discover SANGAM
      </a>

    </section>
  );
}