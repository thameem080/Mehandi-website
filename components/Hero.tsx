"use client";

import { useEffect, useRef } from "react";
import { Phone, ChevronDown, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("opacity-100", "translate-y-0");
            e.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = textRef.current?.querySelectorAll(".anim-item");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToGallery = () => {
    document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1A0A0E 0%, #2C1010 40%, #3D1A1A 70%, #1A0A0E 100%)",
      }}
    >
      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Mandala rings */}
        {[300, 500, 700, 900].map((size, i) => (
          <div
            key={i}
            className="absolute border border-[#C9A84C] rounded-full opacity-[0.06]"
            style={{
              width: size,
              height: size,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              animation: `spin-slow ${20 + i * 5}s linear infinite ${i % 2 === 0 ? "" : "reverse"}`,
            }}
          />
        ))}

        {/* Gold particle dots */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#C9A84C] opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}

        {/* Decorative gradient orbs */}
        <div
          className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #C9A84C, transparent)",
            top: "20%",
            right: "10%",
            animation: "float 6s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, #8B1A2A, transparent)",
            bottom: "20%",
            left: "5%",
            animation: "float 8s ease-in-out infinite reverse",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4" ref={textRef}>
        {/* Badge */}
        <div
          className="anim-item opacity-0 translate-y-8 transition-all duration-700 inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full text-sm font-medium tracking-widest uppercase"
          style={{
            background: "rgba(201, 168, 76, 0.15)",
            border: "1px solid rgba(201, 168, 76, 0.3)",
            color: "#C9A84C",
            transitionDelay: "0ms",
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "3px",
          }}
        >
          <Sparkles size={14} />
          Award-Winning Mehndi Artist
          <Sparkles size={14} />
        </div>

        {/* Main Heading */}
        <div
          className="anim-item opacity-0 translate-y-8 transition-all duration-700 mb-4"
          style={{ transitionDelay: "150ms" }}
        >
          <div
            style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              color: "#C9A84C",
              lineHeight: 1.1,
              textShadow: "0 0 60px rgba(201, 168, 76, 0.3)",
            }}
          >
            Zara Mehndi Art
          </div>
        </div>

        {/* Subtitle */}
        <div
          className="anim-item opacity-0 translate-y-8 transition-all duration-700 mb-6"
          style={{ transitionDelay: "300ms" }}
        >
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.5rem, 4vw, 2.8rem)",
              color: "#F5E6C8",
              fontWeight: 300,
              letterSpacing: "2px",
              lineHeight: 1.3,
            }}
          >
            Where Every Design Tells{" "}
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Your Story</span>
          </h1>
        </div>

        {/* Description */}
        <div
          className="anim-item opacity-0 translate-y-8 transition-all duration-700 mb-10 max-w-2xl mx-auto"
          style={{ transitionDelay: "450ms" }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
              color: "rgba(245, 230, 200, 0.8)",
              lineHeight: 1.8,
              fontStyle: "italic",
            }}
          >
            Specializing in Bridal Mehndi, Arabic Patterns & Traditional Designs.
            Over 500+ happy brides adorned. Based in Chennai — available pan-India.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className="anim-item opacity-0 translate-y-8 transition-all duration-700 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          style={{ transitionDelay: "600ms" }}
        >
          <a
            href="https://wa.me/919344589238?text=Hi%20Zara!%20I%27d%20like%20to%20book%20a%20Bridal%20Mehndi%20appointment.%20Please%20share%20your%20availability."
            id="hero-whatsapp-btn"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, #25D366, #128C7E)",
              color: "white",
              boxShadow: "0 8px 30px rgba(37, 211, 102, 0.35)",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.1rem",
            }}
          >
            <FaWhatsapp size={22} />
            Book on WhatsApp
          </a>

          <a
            href="tel:+919344589238"
            id="hero-call-btn"
            className="group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, #C9A84C, #A07830)",
              color: "#1A0A0E",
              border: "none",
              boxShadow: "0 8px 30px rgba(201, 168, 76, 0.35)",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.2rem",
              fontWeight: 800,
            }}
          >
            <Phone size={18} />
            +91 93445 89238
          </a>
        </div>

        {/* Stats */}
        <div
          className="anim-item opacity-0 translate-y-8 transition-all duration-700 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          style={{ transitionDelay: "750ms" }}
        >
          {[
            { number: "500+", label: "Happy Brides" },
            { number: "8+", label: "Years Experience" },
            { number: "50+", label: "Design Styles" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  color: "#C9A84C",
                  lineHeight: 1,
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "0.8rem",
                  color: "rgba(245, 230, 200, 0.7)",
                  letterSpacing: "1px",
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <button
        onClick={scrollToGallery}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300"
        style={{ color: "#C9A84C" }}
      >
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem", letterSpacing: "2px" }}>
          SCROLL
        </span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #FDF8F0)" }}
      />
    </section>
  );
}
