export default function Navbar() {
  return (
    <nav className="flex flex-col md:flex-row items-center justify-between gap-5 px-6 md:px-12 py-6 bg-[#641B2B] text-[#F5F0E6]">

      <a href="/" className="text-3xl font-bold tracking-wide">
        संगम
        <span className="block text-xs tracking-[0.3em] text-[#C5A05A] text-center">
          SANGAM
        </span>
      </a>

      <div className="flex flex-wrap justify-center gap-5 md:gap-8 text-sm md:text-base">
        <a href="/" className="hover:text-[#C5A05A]">Home</a>
        <a href="/explore" className="hover:text-[#C5A05A]">Explore Art</a>
        <a href="/artists" className="hover:text-[#C5A05A]">Artists</a>
        <a href="/about" className="hover:text-[#C5A05A]">About Us</a>
      </div>

      <a
        href="/login"
        className="border border-[#C5A05A] px-5 py-2 rounded hover:bg-[#C5A05A] hover:text-[#641B2B] transition"
      >
        Join as an Artist
      </a>

    </nav>
  );
}