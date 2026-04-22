"use client";

import { Phone } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";

const footerLinks = {
  Services: ["Bridal Mehndi", "Arabic Mehndi", "Party Mehndi", "Traditional Designs", "Corporate Events"],
  "Quick Links": ["About Us", "Gallery", "Pricing", "Availability", "Contact"],
  Cities: ["Chennai", "Coimbatore", "Madurai", "Trichy", "Bangalore", "Pan-India Travel"],
};

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #1A0A0E 0%, #0D0507 100%)" }}
    >
      {/* Top gold divider */}
      <div
        className="w-full h-0.5"
        style={{ background: "linear-gradient(to right, transparent, #C9A84C 30%, #A07830 70%, transparent)" }}
      />

      {/* Decorative mandala watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none"
        style={{ fontSize: "28rem" }}
      >

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <div className="mb-5">
              <span
                style={{
                  fontFamily: "'Great Vibes', cursive",
                  fontSize: "2.8rem",
                  color: "#C9A84C",
                  display: "block",
                  lineHeight: 1,
                }}
              >
                Zara
              </span>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.7rem",
                  color: "#C9A84C",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                  opacity: 0.8,
                }}
              >
                Mehndi Art
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "rgba(245,230,200,0.6)",
                fontSize: "1rem",
                lineHeight: 1.8,
                marginBottom: "1.5rem",
              }}
            >
              Chennai&apos;s most sought-after Mehndi artist. Bringing art, tradition & luxury to your most special moments.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: <FaWhatsapp size={18} />, href: "https://wa.me/919344589238", color: "#25D366", id: "footer-whatsapp" },
                { icon: <FaInstagram size={18} />, href: "https://instagram.com", color: "#E1306C", id: "footer-instagram" },
                { icon: <FaFacebook size={18} />, href: "https://facebook.com", color: "#1877F2", id: "footer-facebook" },
                { icon: <FaYoutube size={18} />, href: "https://youtube.com", color: "#FF0000", id: "footer-youtube" },
              ].map((s) => (
                <a
                  key={s.id}
                  id={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    background: "rgba(201,168,76,0.08)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    color: s.color,
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                className="mb-5 text-sm tracking-widest uppercase font-semibold"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: "#C9A84C" }}
              >
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() =>
                        scrollTo(
                          link === "About Us"
                            ? "about"
                            : link === "Quick Links"
                            ? "home"
                            : link.toLowerCase().replace(/\s+/g, "")
                        )
                      }
                      className="group flex items-center gap-2 transition-colors duration-200 hover:text-[#C9A84C]"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        color: "rgba(245,230,200,0.55)",
                        fontSize: "1rem",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      <span
                        className="w-1 h-1 rounded-full bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      />
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}
        >
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.4)", fontSize: "0.9rem" }}>
            © {new Date().getFullYear()} Zara Mehndi Art. All Rights Reserved. Crafted with love in Chennai.
          </p>
          <a
            href="tel:+919344589238"
            id="footer-call-btn"
            className="flex items-center gap-2 transition-colors hover:text-[#C9A84C]"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.5)", fontSize: "0.95rem" }}
          >
            <Phone size={14} />
            +91 93445 89238
          </a>
        </div>
      </div>
    </footer>
  );
}
