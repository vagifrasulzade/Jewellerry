const categories = [
  {
    label: "Bangles",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPqSuTFJ_RSUfESQE2eZm0iGFICW03Gr3X7A&s",
  },
  {
    label: "Chains",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
  },
  {
    label: "Earrings",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80",
  },
  {
    label: "Neckwears",
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80",
  },
  {
    label: "Pendants",
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80",
  },
  {
    label: "Rings",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=1600&q=80')",
          }}
        />
        {/* Light overlay */}
        <div className="absolute inset-0 bg-white/10" />

        {/* Center Card */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="bg-white/90 backdrop-blur-sm px-10 py-10 max-w-sm w-full shadow-lg">
            {/* Title with gold border accent */}
            <div className="relative mb-6">
              <div className="absolute top-0 left-0 w-16 h-8 border-t-2 border-l-2 border-[#c8a87a]" />
              <div className="absolute bottom-0 right-0 w-16 h-8 border-b-2 border-r-2 border-[#c8a87a]" />
              <h1 className="text-[#1a2744] text-4xl font-serif font-bold text-center py-4 px-2">
                Gold Jewellery
              </h1>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-4 mb-5">
              <span className="text-[#1a2744] text-4xl font-bold">10K+</span>
              <div className="w-px h-12 bg-[#c8a87a]" />
              <p className="text-[#c8a87a] text-xs font-semibold uppercase leading-5 tracking-wide">
                Lorem Ipsum <br /> Simply Dummy <br /> Lorem
              </p>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-300 mb-4" />

            {/* Description */}
            <p className="text-gray-500 text-xs text-center leading-5">
              Lorem Ipsum Is Simply Dummy Text Of The Printing <br />
              And Typesetting Industry.
            </p>

            {/* Slide dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <span className="w-6 h-1 bg-[#1a2744] rounded-full" />
              <span className="w-3 h-1 bg-gray-300 rounded-full" />
              <span className="w-3 h-1 bg-gray-300 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="bg-[#faf6f0] py-3">
        <div className="grid grid-cols-3 md:grid-cols-6">
          {categories.map((cat) => (
            <a
              key={cat.label}
              href="#"
              className="relative h-64 overflow-hidden group cursor-pointer"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${cat.image}')` }}
              />
              {/* Bottom gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-0 right-0 text-center text-white text-sm font-semibold tracking-widest uppercase">
                {cat.label}
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
