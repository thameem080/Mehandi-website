"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn, ExternalLink } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const categories = ["All", "Bridal", "Arabic", "Traditional", "Party", "Feet"];

const portfolioItems = [
  {
    id: 1,
    category: "Bridal",
    title: "Full Bridal Set",
    desc: "Intricate full hand bridal design with Mughal motifs",
    image: "/images/bridal_full_hand.jpg",
    height: "tall",
    glowColor: "#C9A84C",
  },
  {
    id: 2,
    category: "Arabic",
    title: "Arabic Florals",
    desc: "Modern Arabic floral vines and rose patterns",
    image: "/images/arabic_florals.jpg",
    height: "medium",
    glowColor: "#E8A87C",
  },
  {
    id: 3,
    category: "Traditional",
    title: "Rajasthani Motifs",
    desc: "Classic peacock and lotus Rajasthani design",
    image: "/images/rajasthani_traditional.jpg",
    height: "short",
    glowColor: "#C9A84C",
  },
  {
    id: 4,
    category: "Party",
    title: "Party Special",
    desc: "Elegant modern party mehndi with floral vines",
    image: "/images/party_mehndi.jpg",
    height: "medium",
    glowColor: "#F0C060",
  },
  {
    id: 5,
    category: "Bridal",
    title: "Dulhan Hath",
    desc: "Complete bridal design with hidden groom's name",
    image: "/images/dulhan_bridal.jpg",
    height: "tall",
    glowColor: "#C9A84C",
  },
  {
    id: 6,
    category: "Feet",
    title: "Bridal Feet",
    desc: "Delicate ankle and feet bridal mehndi",
    image: "/images/bridal_feet.jpg",
    height: "medium",
    glowColor: "#D4AF60",
  },
  {
    id: 7,
    category: "Arabic",
    title: "Gulf Arabic",
    desc: "Minimalist Gulf-style arabic with crescent motifs",
    image: "/images/minimalist_arabic.jpg",
    height: "short",
    glowColor: "#E8A87C",
  },
  {
    id: 8,
    category: "Traditional",
    title: "Indo-Arabic Fusion",
    desc: "Stunning blend of Indian and Arabic patterns",
    image: "/images/indo_arabic_fusion.jpg",
    height: "tall",
    glowColor: "#C9A84C",
  },
  {
    id: 9,
    category: "Party",
    title: "Birthday Special",
    desc: "Festive modern mehndi for birthday celebrations",
    image: "/images/birthday_party.jpg",
    height: "short",
    glowColor: "#F0C060",
  },
  {
    id: 10,
    category: "Feet",
    title: "Jewel Feet",
    desc: "Jewellery-inspired anklet mehndi design",
    image: "/images/jewel_feet.jpg",
    height: "medium",
    glowColor: "#D4AF60",
  },
  {
    id: 11,
    category: "Bridal",
    title: "Royal Mughal",
    desc: "Mughal-era inspired royal bridal art",
    image: "/images/royal_mughal.jpg",
    height: "medium",
    glowColor: "#C9A84C",
  },
  {
    id: 12,
    category: "Arabic",
    title: "Minimalist Arabic",
    desc: "Chic minimalist arabic for the modern bride",
    image: "/images/arabic_florals.jpg",
    height: "tall",
    glowColor: "#E8C470",
  },
];

const heightMap = { tall: 320, medium: 240, short: 180 };

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<(typeof portfolioItems)[0] | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const filtered = active === "All" ? portfolioItems : portfolioItems.filter((p) => p.category === active);

  return (
    <section id="gallery" className="py-24 relative" style={{ background: "#0E0608" }}>
      {/* Ambient glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)" }}
      />

      {/* Global glow CSS */}
      <style>{`
        .portfolio-card {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
          isolation: isolate;
        }
        .portfolio-card::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 22px;
          padding: 2px;
          background: linear-gradient(135deg, rgba(201,168,76,0.6), rgba(107,15,26,0.4), rgba(201,168,76,0.3));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 2;
        }
        .portfolio-card:hover::before {
          opacity: 1;
        }
        .portfolio-card:hover {
          transform: translateY(-8px) scale(1.02);
        }
        .portfolio-card .card-img {
          transition: transform 0.6s ease;
        }
        .portfolio-card:hover .card-img {
          transform: scale(1.08);
        }
        .portfolio-card .card-overlay {
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        .portfolio-card:hover .card-overlay {
          opacity: 1;
        }
        .portfolio-card .card-label {
          transform: translateY(8px);
          transition: transform 0.35s ease, opacity 0.35s ease;
          opacity: 0;
        }
        .portfolio-card:hover .card-label {
          transform: translateY(0);
          opacity: 1;
        }
        .glow-gold {
          box-shadow: 0 0 0 rgba(201,168,76,0);
          transition: box-shadow 0.4s ease;
        }
        .portfolio-card:hover .glow-gold {
          box-shadow: 0 8px 40px rgba(201,168,76,0.45), 0 0 60px rgba(201,168,76,0.15);
        }
        .category-btn-active {
          background: linear-gradient(135deg, #C9A84C, #A07830) !important;
          color: #1A0A0E !important;
          box-shadow: 0 4px 20px rgba(201,168,76,0.4), 0 0 30px rgba(201,168,76,0.2) !important;
          border-color: transparent !important;
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(201,168,76,0.3), 0 0 40px rgba(201,168,76,0.1); }
          50% { box-shadow: 0 0 35px rgba(201,168,76,0.55), 0 0 60px rgba(201,168,76,0.25); }
        }
        .lightbox-glow {
          animation: glow-pulse 2.5s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p
            className="text-sm tracking-[4px] uppercase mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Portfolio
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#F5E6C8",
              textShadow: "0 0 40px rgba(201,168,76,0.25)",
            }}
          >
            Gallery of Art
          </h2>
          <div
            className="w-32 h-0.5 mx-auto mb-6"
            style={{ background: "linear-gradient(to right, transparent, #C9A84C, #E2C06A, #C9A84C, transparent)" }}
          />
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.55)", fontSize: "1.1rem" }}>
            Each design tells a story of love, tradition &amp; artistry
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase()}`}
              onClick={() => setActive(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${active === cat ? "category-btn-active" : ""}`}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1rem",
                background: active === cat ? undefined : "rgba(201,168,76,0.07)",
                color: active === cat ? undefined : "#C9A84C",
                border: "1px solid rgba(201,168,76,0.25)",
                letterSpacing: "0.5px",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4" style={{ columnGap: "1rem" }}>
          {filtered.map((item) => {
            const h = heightMap[item.height as keyof typeof heightMap];
            return (
              <div
                key={item.id}
                className="break-inside-avoid mb-4 portfolio-card glow-gold"
                style={{
                  height: `${h}px`,
                  boxShadow: hovered === item.id
                    ? `0 8px 40px ${item.glowColor}55, 0 0 60px ${item.glowColor}20`
                    : "0 4px 20px rgba(0,0,0,0.4)",
                }}
                onClick={() => setLightbox(item)}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Real image */}
                <div className="card-img w-full h-full relative">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                    priority={item.id <= 4}
                  />
                  {/* Gradient overlay always visible at bottom */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to bottom, transparent 40%, rgba(26,10,14,0.85) 100%)",
                    }}
                  />
                </div>

                {/* Always-visible label at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-3 z-10"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          color: item.glowColor,
                          fontWeight: 700,
                          fontSize: "0.85rem",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          color: "rgba(245,230,200,0.5)",
                          fontSize: "0.7rem",
                        }}
                      >
                        {item.category}
                      </p>
                    </div>
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(201,168,76,0.2)" }}
                    >
                      <ZoomIn size={13} style={{ color: item.glowColor }} />
                    </div>
                  </div>
                </div>

                {/* Hover overlay */}
                <div
                  className="card-overlay absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[20px]"
                  style={{ background: "rgba(26,5,10,0.72)", backdropFilter: "blur(2px)" }}
                >
                  <ZoomIn size={28} style={{ color: item.glowColor }} />
                  <p
                    className="text-center px-4"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "rgba(245,230,200,0.9)",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {item.desc}
                  </p>
                  <span
                    className="px-3 py-0.5 rounded-full text-xs font-semibold"
                    style={{
                      background: `${item.glowColor}25`,
                      border: `1px solid ${item.glowColor}60`,
                      color: item.glowColor,
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {item.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="https://wa.me/919344589238?text=Hi%20Zara!%20I%20saw%20your%20gallery%20and%20would%20love%20to%20book%20an%20appointment."
            id="gallery-book-btn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-9 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-2"
            style={{
              background: "linear-gradient(135deg, #25D366, #128C7E)",
              color: "white",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.15rem",
              boxShadow: "0 8px 30px rgba(37,211,102,0.35), 0 0 60px rgba(37,211,102,0.1)",
            }}
          >
            <FaWhatsapp size={20} />
            Book Your Design on WhatsApp
          </a>
        </div>
      </div>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "rgba(10,3,5,0.96)", backdropFilter: "blur(12px)" }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative rounded-3xl overflow-hidden shadow-2xl lightbox-glow max-w-lg w-full"
            style={{
              border: `1px solid ${lightbox.glowColor}50`,
              background: "linear-gradient(160deg, #1A0A0E, #0E0608)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              id="lightbox-close-btn"
              className="absolute top-4 right-4 z-10 p-2 rounded-full transition-all hover:scale-110"
              style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C" }}
            >
              <X size={20} />
            </button>

            {/* Image */}
            <div className="relative w-full" style={{ height: "340px" }}>
              <Image
                src={lightbox.image}
                alt={lightbox.title}
                fill
                className="object-cover"
                sizes="500px"
              />
              {/* Bottom gradient */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, transparent 50%, #1A0A0E 100%)" }}
              />
            </div>

            {/* Info */}
            <div className="p-6 pt-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: lightbox.glowColor,
                      fontSize: "1.5rem",
                      fontWeight: 700,
                    }}
                  >
                    {lightbox.title}
                  </h3>
                  <span
                    className="inline-block px-3 py-0.5 rounded-full text-xs mt-1"
                    style={{
                      background: `${lightbox.glowColor}18`,
                      border: `1px solid ${lightbox.glowColor}40`,
                      color: lightbox.glowColor,
                      fontFamily: "'Cormorant Garamond', serif",
                      letterSpacing: "1px",
                    }}
                  >
                    {lightbox.category}
                  </span>
                </div>
                <ExternalLink size={18} style={{ color: "rgba(245,230,200,0.3)", marginTop: "4px" }} />
              </div>
              <p
                className="mb-5"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "rgba(245,230,200,0.65)",
                  fontSize: "1rem",
                  lineHeight: 1.7,
                }}
              >
                {lightbox.desc}
              </p>
              <a
                href={`https://wa.me/919344589238?text=Hi%20Zara!%20I%20love%20your%20%22${encodeURIComponent(lightbox.title)}%22%20design.%20Can%20I%20book%20this%20for%20my%20event%3F`}
                id="lightbox-book-btn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-bold transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "white",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.05rem",
                  boxShadow: "0 8px 25px rgba(37,211,102,0.3)",
                }}
              >
                <FaWhatsapp size={18} />
                Book This Design
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
