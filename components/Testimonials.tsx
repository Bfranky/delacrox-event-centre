interface Review {
  name: string;
  rating: number;
  date: string;
  review: string;
  initials: string;
}

const reviews: Review[] = [
  {
    name: "Opeyemi Akinpelu",
    rating: 5,
    date: "5 months ago",
    initials: "OA",
    review:
      "Delacroix is a great and lovely place to be. The environment is top-notch and the service was excellent. Highly recommended!",
  },
  {
    name: "Bello Tunji",
    rating: 4,
    date: "3 months ago",
    initials: "BT",
    review:
      "It's not too bad for the price. Good value and a comfortable environment. Would definitely visit again for the next occasion.",
  },
  {
    name: "Olaberry World",
    rating: 5,
    date: "5 years ago",
    initials: "OW",
    review:
      "Best place to chill and enjoy great music with perfect sound production. The ambiance is absolutely 💯 — nothing short of amazing.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-navy">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-[0.7rem] mb-4">
            Guest Experiences
          </p>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3rem)] text-cream mb-6">
            What People <span className="gold-gradient">Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <span className="text-gold text-xl">★★★★☆</span>
            <span className="text-cream/50 text-sm">
              4.1 out of 5 · 120 Google Reviews
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map(({ name, rating, date, review, initials }) => (
            <div
              key={name}
              className="bg-charcoal border border-gold/20 hover:border-gold/50 rounded-2xl p-8 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className="text-gold text-sm">
                {"★".repeat(rating)}
                {"☆".repeat(5 - rating)}
              </div>

              <p className="text-cream/70 leading-relaxed italic text-sm flex-1">
                &ldquo;{review}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold font-bold text-xs shrink-0 font-playfair">
                  {initials}
                </div>
                <div>
                  <p className="font-playfair text-cream text-sm font-semibold">
                    {name}
                  </p>
                  <p className="text-cream/35 text-xs">{date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}