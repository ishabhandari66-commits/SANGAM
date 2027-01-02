import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ArtworkCard from "@/components/ArtworkCard";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#302019]">

      <Navbar />

      <Hero />

      <section className="px-6 md:px-12 py-16">

        <div className="text-center mb-12">
          <p className="text-[#8A713D] uppercase tracking-[0.2em] text-sm mb-3">
            Discover Our Traditions
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#641B2B]">
            Explore India's Heritage
          </h2>

          <p className="text-[#5B5149] mt-4 max-w-2xl mx-auto">
            Discover the creativity, craftsmanship and cultural stories
            that make India's heritage unique.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <ArtworkCard
            title="Traditional Paintings"
            description="Discover India's beautiful painting traditions and the artists who keep them alive."
          />

          <ArtworkCard
            title="Traditional Crafts"
            description="Explore the creativity and craftsmanship of India's talented artisans."
          />

          <ArtworkCard
            title="Cultural Heritage"
            description="Experience the diverse artistic traditions and cultural expressions of India."
          />

        </div>

      </section>

      <Footer />

    </main>
  );
}