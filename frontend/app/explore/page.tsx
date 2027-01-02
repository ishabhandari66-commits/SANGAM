import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArtworkCard from "@/components/ArtworkCard";

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#302019]">
      <Navbar />

      <section className="px-6 md:px-12 py-20 text-center">
        <p className="text-[#8A713D] uppercase tracking-widest mb-4">
          Discover the Traditions
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-[#641B2B] mb-6">
          Explore Indian Art
        </h1>

        <p className="max-w-2xl mx-auto text-[#5B5149]">
          Journey through India's diverse artistic traditions,
          craftsmanship and cultural expressions.
        </p>
      </section>

      <section className="px-6 md:px-12 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <ArtworkCard
            title="Traditional Paintings"
            description="Explore the colours, techniques and stories of India's painting traditions."
          />

          <ArtworkCard
            title="Traditional Crafts"
            description="Discover the skills and creativity behind traditional Indian craftsmanship."
          />

          <ArtworkCard
            title="Cultural Heritage"
            description="Experience the traditions and artistic expressions passed through generations."
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}