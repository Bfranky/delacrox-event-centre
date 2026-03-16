interface Service {
  emoji: string;
  title: string;
  desc: string;
}

const services: Service[] = [
  {
    emoji: "💍",
    title: "Weddings & Receptions",
    desc: "Say your vows surrounded by elegant décor, premium lighting, and an atmosphere that makes the moment unforgettable.",
  },
  {
    emoji: "🎂",
    title: "Birthday Celebrations",
    desc: "From intimate gatherings to lavish birthday parties, we set the perfect scene for every milestone.",
  },
  {
    emoji: "💼",
    title: "Corporate Events",
    desc: "Professional setup with state-of-the-art sound systems for seminars, product launches, and conferences.",
  },
  {
    emoji: "🍽️",
    title: "Dine-In Experience",
    desc: "Enjoy a premium dine-in experience in a beautifully curated environment with excellent service.",
  },
  {
    emoji: "📦",
    title: "Takeaway Service",
    desc: "Enjoy our catering quality from the comfort of your home with our convenient takeaway option.",
  },
  {
    emoji: "🎵",
    title: "Sound & Production",
    desc: "Crisp, immersive audio that sets the mood — whether it's a DJ night or a live band performance.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-navy">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-[0.7rem] mb-4">
            What We Offer
          </p>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3rem)] text-cream">
            Our <span className="gold-gradient">Services</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ emoji, title, desc }) => (
            <div
              key={title}
              className="bg-charcoal border border-gold/10 hover:border-gold/45 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className="text-4xl mb-5">{emoji}</div>
              <h3 className="font-playfair text-xl text-cream mb-3">
                {title}
              </h3>
              <p className="text-cream/50 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}