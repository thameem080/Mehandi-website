"use client";

import { Check, Flower, Crown, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const packages = [
  {
    id: "simple",
    name: "Simple",
    subtitle: "Perfect for everyday events",
    price: "₹500",
    priceNote: "onwards",
    icon: <Flower size={48} className="mx-auto" style={{ color: "#C9A84C" }} />,
    color: "#5C3D30",
    accentColor: "#9C7B6A",
    features: [
      "Single hand design",
      "Arabic or floral pattern",
      "30–45 min session",
      "Natural henna paste",
      "Basic finger work",
    ],
    whatsapp: "Hi%20Zara!%20I%27d%20like%20to%20book%20the%20Simple%20Mehndi%20package.%20Please%20share%20your%20availability.",
    popular: false,
  },
  {
    id: "bridal",
    name: "Bridal",
    subtitle: "Your most magical day",
    price: "₹7,000",
    priceNote: "full set",
    icon: <Crown size={48} className="mx-auto" style={{ color: "#C9A84C" }} />,
    color: "#6B0F1A",
    accentColor: "#C9A84C",
    features: [
      "Full hands + feet (both sides)",
      "Custom bridal design",
      "Groom initials hidden in design",
      "Organic + natural henna",
      "Pre-bridal consultation included",
      "3–5 hour session",
      "Free touch-up service",
    ],
    whatsapp: "Hi%20Zara!%20I%27d%20like%20to%20book%20the%20Bridal%20Mehndi%20package%20for%20my%20wedding.%20Please%20share%20details.",
    popular: true,
  },
  {
    id: "party",
    name: "Party",
    subtitle: "Celebrate in style",
    price: "₹1,500",
    priceNote: "per person",
    icon: <Sparkles size={48} className="mx-auto" style={{ color: "#A07830" }} />,
    color: "#2C1810",
    accentColor: "#A07830",
    features: [
      "Both hands (front + back)",
      "Arabic or traditional style",
      "1–1.5 hour session",
      "Gel-based cone available",
      "Group discounts applicable",
      "Travel to venue",
    ],
    whatsapp: "Hi%20Zara!%20I%27d%20like%20to%20book%20the%20Party%20Mehndi%20package.%20Please%20share%20group%20pricing.",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden" style={{ background: "#FDF8F0" }}>
      {/* Decorative top border */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="text-sm tracking-[4px] uppercase mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Investment
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2C1810" }}
          >
            Pricing Packages
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto mb-6" />
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "#9C7B6A", fontSize: "1.1rem" }}>
            All packages include premium henna — no chemicals, 100% natural
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              id={`pricing-${pkg.id}`}
              className="relative rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{
                background: pkg.popular
                  ? `linear-gradient(160deg, #2C1010 0%, #1A0A0E 100%)`
                  : "white",
                border: pkg.popular ? "none" : "1px solid rgba(201,168,76,0.2)",
                boxShadow: pkg.popular
                  ? "0 20px 60px rgba(107,15,26,0.4)"
                  : "0 4px 20px rgba(0,0,0,0.06)",
              }}
            >
              {/* Popular badge */}
              {pkg.popular && (
                <div
                  className="absolute top-0 left-0 right-0 py-2 text-center text-xs font-bold tracking-widest uppercase"
                  style={{ background: "linear-gradient(135deg, #C9A84C, #A07830)", color: "#1A0A0E" }}
                >
                  ⭐ Most Popular
                </div>
              )}

              <div className={`p-8 flex-1 flex flex-col ${pkg.popular ? "pt-12" : ""}`}>
                {/* Package header */}
                <div className="text-center mb-6">
                  <div
                    className="mb-3 flex justify-center"
                    style={{ filter: `drop-shadow(0 0 10px ${pkg.accentColor}66)` }}
                  >
                    {pkg.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.8rem",
                      color: pkg.popular ? "#C9A84C" : "#2C1810",
                      fontWeight: 700,
                    }}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: pkg.popular ? "rgba(245,230,200,0.6)" : "#9C7B6A",
                      fontSize: "0.95rem",
                      fontStyle: "italic",
                    }}
                  >
                    {pkg.subtitle}
                  </p>
                </div>

                {/* Price */}
                <div className="text-center mb-6 pb-6" style={{ borderBottom: `1px solid ${pkg.popular ? "rgba(201,168,76,0.2)" : "rgba(201,168,76,0.15)"}` }}>
                  <span
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "2.5rem",
                      fontWeight: 800,
                      color: pkg.popular ? "#C9A84C" : "#6B0F1A",
                    }}
                  >
                    {pkg.price}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "0.9rem",
                      color: pkg.popular ? "rgba(245,230,200,0.5)" : "#9C7B6A",
                      marginLeft: "6px",
                    }}
                  >
                    {pkg.priceNote}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-8">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: pkg.accentColor }}
                      />
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          color: pkg.popular ? "rgba(245,230,200,1)" : "#1A0A0E",
                          fontSize: "1.05rem",
                          fontWeight: 700,
                        }}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={`https://wa.me/919344589238?text=${pkg.whatsapp}`}
                  id={`book-${pkg.id}-btn`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-full font-bold text-base transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
                  style={{
                    background: pkg.popular
                      ? "linear-gradient(135deg, #25D366, #128C7E)"
                      : `linear-gradient(135deg, #6B0F1A, #8B1A2A)`,
                    color: "white",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.05rem",
                    boxShadow: pkg.popular ? "0 8px 25px rgba(37,211,102,0.3)" : "0 8px 25px rgba(107,15,26,0.3)",
                  }}
                >
                  <FaWhatsapp size={18} />
                  Book via WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center mt-10"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: "#9C7B6A", fontSize: "1rem", fontStyle: "italic" }}
        >
          * Travel charges may apply. Custom packages available on request. All prices subject to design complexity.
        </p>
      </div>

      {/* Decorative bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{ background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }}
      />
    </section>
  );
}
