const links = ["About", "Services", "Gallery", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-gold/10 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-6">
        {/* Brand */}
        <div>
          <p className="font-playfair text-xl font-bold">
            <span className="gold-gradient">Delacrox</span>{" "}
            <span className="text-cream">Event Centre</span>
          </p>
          <p className="text-cream/35 text-xs mt-1">
            Ajegunle, Abeokuta, Nigeria
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-8 flex-wrap">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-cream/45 hover:text-gold text-sm no-underline transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-cream/25 text-xs">
          © {new Date().getFullYear()} Delacrox Event Centre. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}