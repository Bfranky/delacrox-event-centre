import { Clock, Star, Users, Music } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Stat {
  icon: LucideIcon;
  label: string;
  value: string;
}

const stats: Stat[] = [
  { icon: Clock, label: "Open 24 Hours", value: "Always" },
  { icon: Star, label: "Average Rating", value: "4.1★" },
  { icon: Users, label: "Happy Clients", value: "120+" },
  { icon: Music, label: "Sound Quality", value: "Premium" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-charcoal">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Text block */}
        <div>
          <p className="text-gold tracking-[0.3em] uppercase text-[0.7rem] mb-4">
            Our Story
          </p>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3rem)] text-cream leading-tight mb-6">
            A Space Built for{" "}
            <span className="gold-gradient">Extraordinary</span> Moments
          </h2>
          <p className="text-cream/60 leading-relaxed mb-4">
            Nestled along the Abeokuta Expressway in Ajegunle, Delacrox Event
            Centre has long been the go-to destination for those who refuse to
            settle for ordinary celebrations. Known for its vibrant ambiance and
            world-class sound production, every corner of our hall is designed
            to elevate your event.
          </p>
          <p className="text-cream/60 leading-relaxed">
            Whether you&apos;re hosting an intimate dinner, a grand wedding
            reception, or a corporate gala — we provide a seamless experience
            from start to finish, open around the clock to suit your schedule.
          </p>
          <a
            href="tel:08154336239"
            className="inline-block mt-8 bg-gold hover:bg-gold-light text-navy px-8 py-3 rounded-full font-bold text-sm no-underline transition-colors duration-300"
          >
            📞 0815 433 6239
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-5">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-navy/60 border border-gold/20 hover:border-gold/50 rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 cursor-default group"
            >
              <Icon
                className="text-gold mb-4 group-hover:scale-110 transition-transform"
                size={30}
              />
              <div className="font-playfair text-3xl text-cream font-bold mb-1">
                {value}
              </div>
              <div className="text-cream/45 text-xs tracking-wide">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}