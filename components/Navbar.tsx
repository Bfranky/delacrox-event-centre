"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = ["About", "Services", "Gallery", "Testimonials", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={[
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-navy/95 backdrop-blur-sm shadow-xl shadow-black/30"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-baseline gap-1 no-underline">
          <span className="gold-gradient font-playfair text-2xl font-bold">
            Delacrox
          </span>
          <span className="text-cream/80 text-base font-light">Event Centre</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none m-0 p-0">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-cream/60 hover:text-gold text-xs tracking-[0.2em] uppercase no-underline transition-colors duration-300"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="tel:08154336239"
          className="hidden md:flex items-center gap-2 bg-gold hover:bg-gold-light text-navy px-5 py-2 rounded-full text-xs font-bold no-underline transition-colors duration-300"
        >
          <Phone size={13} />
          Book Now
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gold bg-transparent border-none cursor-pointer p-0"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-charcoal px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-cream/80 text-lg no-underline hover:text-gold transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="tel:08154336239"
            className="mt-2 bg-gold text-navy text-center py-3 rounded-full font-bold no-underline"
          >
            📞 Call to Book
          </a>
        </div>
      )}
    </nav>
  );
}