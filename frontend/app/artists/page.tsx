import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ArtistsPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#302019]">
      <Navbar />

      <section className="px-6 md:px-12 py-24 text-center">
        <p className="text-[#8A713D] uppercase tracking-widest mb-4">
          The Hands Behind the Art
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-[#641B2B] mb-6">
          Meet Our Artists
        </h1>

        <p className="max-w-2xl mx-auto text-[#5B5149]">
          Every artwork carries a story. Discover the artists,
          artisans and cultural practitioners who keep India's
          traditional art forms alive.
        </p>

        <div className="mt-12 bg-white rounded-lg shadow-md p-12 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[#641B2B] mb-4">
            Artist Profiles Coming Soon
          </h2>

          <p className="text-[#5B5149]">
            This space will showcase artist backgrounds, skills,
            creative journeys and traditional art forms.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}