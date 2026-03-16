interface GalleryImage {
  url: string;
  label: string;
  category: string;
}

const images: GalleryImage[] = [
  {
    url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
    label: "Grand Banquet Hall",
    category: "Interior",
  },
  {
    url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    label: "Wedding Reception Setup",
    category: "Events",
  },
  {
    url: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80",
    label: "Fine Dining Experience",
    category: "Food & Dining",
  },
  {
    url: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=800&q=80",
    label: "Elegant Table Décor",
    category: "Events",
  },
  {
    url: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80",
    label: "Venue Entrance",
    category: "Outdoor",
  },
  {
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    label: "Gourmet Catering",
    category: "Food & Dining",
  },
  {
    url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    label: "Birthday Celebration",
    category: "Events",
  },
  {
    url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    label: "Banquet Spread",
    category: "Food & Dining",
  },
  {
    url: "https://images.unsplash.com/photo-1561912774-79769a0a0a7a?w=800&q=80",
    label: "Hall Interior",
    category: "Interior",
  },
];

const categoryColors: Record<string, string> = {
  Interior: "bg-gold/20 text-gold",
  Events: "bg-cream/10 text-cream",
  "Food & Dining": "bg-gold/20 text-gold",
  Outdoor: "bg-cream/10 text-cream",
};

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-[0.7rem] mb-4">
            Visual Tour
          </p>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3rem)] text-cream">
            Inside <span className="gold-gradient">Delacrox</span>
          </h2>
          <p className="text-cream/50 text-sm mt-4 max-w-xl mx-auto">
            A glimpse into the elegance, ambiance, and world-class experience
            that awaits you at Delacrox Event Centre.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map(({ url, label, category }, index) => (
            <div
              key={index}
              className={[
                "relative overflow-hidden rounded-2xl group cursor-default transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40",
                index === 0 ? "md:col-span-2 aspect-video" : "aspect-square",
              ].join(" ")}
            >
              {/* Image */}
              <img
                src={url}
                alt={label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Label slides up on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span
                  className={`text-[0.6rem] uppercase tracking-[0.2em] px-2 py-1 rounded-full mb-2 inline-block ${categoryColors[category]}`}
                >
                  {category}
                </span>
                <p className="font-playfair text-cream text-sm font-semibold">
                  {label}
                </p>
              </div>

              {/* Gold border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/40 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-4">
          <p className="text-cream/30 text-xs">
            📸 Photos are representative of our venue style and services
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-gold/40 text-gold hover:bg-gold/10 text-xs uppercase tracking-[0.15em] px-6 py-3 rounded-full no-underline transition-colors duration-300"
          >
            Book a Physical Tour →
          </a>
        </div>
      </div>
    </section>
  );
}