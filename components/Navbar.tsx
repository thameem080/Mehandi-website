"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "navbar-glass shadow-lg py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo("#home")} className="group">
            <div className="flex flex-col leading-tight">
              <span
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "2rem",
                  color: "#6B0F1A",
                  lineHeight: 1,
                }}
              >
                Zara
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.65rem",
                  color: "#C9A84C",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                }}
              >
                Mehndi Art
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="relative text-sm font-bold tracking-wide transition-colors duration-300 group"
                style={{ color: "#1A0A0E", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 700 }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9A84C] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919344589238"
              id="navbar-call-btn"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300"
              style={{ background: "#C9A84C", color: "#1A0A0E", fontFamily: "'Cormorant Garamond', serif" }}
            >
              <Phone size={14} />
              Call Now
            </a>
            <a
              href="https://wa.me/919344589238?text=Hi%20Zara!%20I%27d%20like%20to%20book%20a%20mehndi%20appointment."
              id="navbar-whatsapp-btn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #25D366, #128C7E)",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              <FaWhatsapp size={16} />
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#6B0F1A]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? "max-h-screen opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div
            className="flex flex-col gap-2 pb-4 rounded-2xl p-4"
            style={{ background: "rgba(253, 248, 240, 0.98)" }}
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-left py-3 px-4 rounded-lg hover:bg-[#F5E6C8] text-[#1A0A0E] font-bold transition-all duration-200"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontWeight: 700 }}
              >
                {link.label}
              </button>
            ))}
            <div className="flex gap-3 mt-2">
              <a
                href="tel:+919344589238"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-[#1A0A0E] font-bold text-sm"
                style={{ background: "#C9A84C" }}
              >
                <Phone size={14} /> Call
              </a>
              <a
                href="https://wa.me/919344589238?text=Hi%20Zara!%20I%27d%20like%20to%20book%20a%20mehndi%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-white font-bold text-sm"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
