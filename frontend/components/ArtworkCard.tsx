type ArtworkCardProps = {
  title: string;
  description: string;
};

export default function ArtworkCard({
  title,
  description,
}: ArtworkCardProps) {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md hover:shadow-xl transition">

      <div className="h-48 bg-[#E5E0D7] rounded flex items-center justify-center">
        <span className="text-[#8A8178] text-sm">
          Artwork Image
        </span>
      </div>

      <h3 className="text-xl font-bold text-[#641B2B] mt-5 mb-2">
        {title}
      </h3>

      <p className="text-[#5B5149] leading-relaxed">
        {description}
      </p>

      <a
        href="/explore"
        className="inline-block mt-5 text-[#8A713D] font-semibold hover:text-[#641B2B]"
      >
        Explore More →
      </a>

    </div>
  );
}