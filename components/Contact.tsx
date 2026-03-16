import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

const contactInfo: ContactItem[] = [
  {
    icon: MapPin,
    label: "Address",
    value: "M7R7+864, Adetiba Street, Abeokuta Expressway, Ajegunle",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "0815 433 6239",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Open 24 Hours · 7 Days a Week",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-[0.7rem] mb-4">
            Find Us
          </p>
          <h2 className="font-playfair text-[clamp(2rem,4vw,3rem)] text-cream">
            Get in <span className="gold-gradient">Touch</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <div className="flex flex-col gap-8">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-5 items-start group">
                <div className="w-12 h-12 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Icon size={20} className="text-gold" />
                </div>
                <div>
                  <p className="text-cream/40 text-[0.65rem] uppercase tracking-[0.2em] mb-1">
                    {label}
                  </p>
                  <p className="text-cream text-sm leading-relaxed">{value}</p>
                </div>
              </div>
            ))}

            <a
              href="https://maps.google.com/?q=Delacrox+Event+Centre+Ajegunle+Abeokuta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy px-8 py-4 rounded-full font-bold text-sm no-underline w-fit transition-colors duration-300 mt-2"
            >
              <Navigation size={15} />
              Get Directions
            </a>
          </div>

          {/* Booking card */}
          <div className="bg-navy border border-gold/20 rounded-3xl p-10 text-center">
            <div className="text-5xl mb-6">🥂</div>
            <h3 className="font-playfair text-3xl text-cream mb-4">
              Ready to Book?
            </h3>
            <p className="text-cream/55 leading-relaxed mb-8 text-sm">
              Call us directly to check availability and reserve your date. Our
              team is available 24/7 to make your event perfect.
            </p>
            <a
              href="tel:08154336239"
              className="block bg-gold hover:bg-gold-light text-navy py-4 rounded-full font-bold text-lg no-underline transition-all duration-300 hover:shadow-xl hover:shadow-gold/20"
            >
              📞 0815 433 6239
            </a>
            <p className="text-cream/25 text-xs mt-4">
              Available 24 hours · Dine-in &amp; Takeaway
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}