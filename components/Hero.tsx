export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-navy via-charcoal to-[#0a1520]"
    >
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gold/8 blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 hero-grid opacity-[0.04] pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-up">
        <p className="text-gold tracking-[0.4em] uppercase text-xs mb-6">
          ✦ Premium Event Venue · Abeokuta, Nigeria ✦
        </p>

        <h1 className="font-playfair text-[clamp(3rem,8vw,7rem)] font-bold leading-[1.1] mb-6">
          <span className="gold-gradient">Delacrox</span>
          <br />
          <span className="text-cream">Event Centre</span>
        </h1>

        <p className="text-cream/60 text-[clamp(1rem,2vw,1.2rem)] max-w-2xl mx-auto mb-10 leading-relaxed">
          Where every celebration finds its perfect stage. Impeccable ambiance,
          flawless sound, and memories crafted to last a lifetime.
        </p>

        {/* Rating */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="text-gold text-xl">★★★★☆</span>
          <span className="text-cream/50 text-sm">4.1 · 120 Google Reviews</span>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="bg-gold hover:bg-gold-light text-navy px-10 py-4 rounded-full font-bold text-xs tracking-[0.15em] uppercase no-underline transition-all duration-300 hover:shadow-lg hover:shadow-gold/30"
          >
            Book Your Event
          </a>
          <a
            href="#about"
            className="border border-gold/50 text-gold hover:bg-gold/10 px-10 py-4 rounded-full text-xs tracking-[0.15em] uppercase no-underline transition-all duration-300"
          >
            Explore Venue
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/25 text-[0.6rem] tracking-[0.3em]">
        <span>SCROLL</span>
        <div className="w-px h-12 bg-linear-to-b from-gold/50 to-transparent" />
      </div>
    </section>
  );
}