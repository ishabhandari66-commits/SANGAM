export default function Footer() {
  return (
    <footer className="bg-[#641B2B] text-[#F5F0E6] px-6 md:px-12 py-10">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">

        <div>
          <h2 className="text-3xl font-bold">संगम</h2>
          <p className="text-sm text-[#C5A05A] tracking-widest mt-1">
            SANGAM
          </p>
          <p className="mt-3 text-sm">
            Celebrating India's Living Heritage.
          </p>
        </div>

        <div className="flex gap-6 text-sm">
          <a href="/explore" className="hover:text-[#C5A05A]">Explore</a>
          <a href="/artists" className="hover:text-[#C5A05A]">Artists</a>
          <a href="/about" className="hover:text-[#C5A05A]">About</a>
        </div>

      </div>

      <div className="border-t border-[#C5A05A]/40 mt-8 pt-5 text-center text-sm">
        © 2027 SANGAM. All rights reserved.
      </div>

    </footer>
  );
}