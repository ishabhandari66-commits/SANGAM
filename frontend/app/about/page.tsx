import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#302019]">
      <Navbar />

      <section className="px-6 md:px-12 py-24 text-center">
        <p className="text-[#8A713D] uppercase tracking-widest mb-4">
          Our Story
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-[#641B2B] mb-8">
          About SANGAM
        </h1>

        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-[#5B5149]">
          SANGAM is a digital platform dedicated to showcasing
          India's living cultural heritage. It provides traditional
          artists and cultural practitioners a space to present
          their work, share their stories and preserve the art
          forms that make India's heritage unique.
        </p>

        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-[#641B2B] mb-4">
              Our Vision
            </h2>

            <p className="text-[#5B5149]">
              To celebrate and preserve India's diverse traditional
              art forms for future generations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-[#641B2B] mb-4">
              Our Mission
            </h2>

            <p className="text-[#5B5149]">
              To connect artists and audiences through a shared
              appreciation of Indian culture and creativity.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}