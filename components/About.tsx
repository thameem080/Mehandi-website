"use client";

import { useRef, useEffect } from "react";
import { Award, Star, Heart, MapPin, Trophy, Sparkles, CheckCircle2 } from "lucide-react";

const certifications = [
  { icon: <Trophy size={20} className="text-[#C9A84C]" />, title: "National Mehndi Championship", year: "2022 Winner" },
  { icon: <Sparkles size={20} className="text-[#C9A84C]" />, title: "Best Bridal Artist", year: "Chennai 2021" },
  { icon: <CheckCircle2 size={20} className="text-[#C9A84C]" />, title: "Certified Henna Artisan", year: "AIHA Certified" },
];

const stats = [
  { icon: <Heart size={22} className="text-[#C9A84C]" />, value: "500+", label: "Brides Made Beautiful" },
  { icon: <Star size={22} className="text-[#C9A84C]" />, value: "4.9★", label: "Average Rating" },
  { icon: <Award size={22} className="text-[#C9A84C]" />, value: "8+", label: "Years of Mastery" },
  { icon: <MapPin size={22} className="text-[#C9A84C]" />, value: "15+", label: "Cities Served" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("opacity-100", "translate-y-0");
            e.target.classList.remove("opacity-0", "translate-y-10");
          }
        });
      },
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 relative overflow-hidden" style={{ background: "#FDF8F0" }}>
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 50%, #C9A84C 1px, transparent 1px),
            radial-gradient(circle at 75% 50%, #6B0F1A 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16 reveal opacity-0 translate-y-10 transition-all duration-700">
          <p
            className="text-sm tracking-[4px] uppercase mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}
          >
            The Artist
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2C1810" }}
          >
            Meet Zara Khan
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Artist Image placeholder with ornate frame */}
          <div
            className="reveal opacity-0 translate-y-10 transition-all duration-700 relative"
            style={{ transitionDelay: "100ms" }}
          >
            <div className="relative mx-auto max-w-sm">
              {/* Outer gold frame */}
              <div
                className="absolute -inset-4 rounded-3xl opacity-30"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, transparent, #C9A84C)",
                  zIndex: 0,
                }}
              />
              {/* Artist card */}
              <div
                className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #2C1010, #1A0A0E)",
                  padding: "2px",
                }}
              >
                <div
                  className="rounded-2xl p-8 text-center"
                  style={{
                    background: "linear-gradient(160deg, #2C1810 0%, #1A0A0E 100%)",
                    minHeight: "380px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* Decor removed */}
                  <p
                    style={{
                      fontFamily: "'Great Vibes', cursive",
                      fontSize: "2.5rem",
                      color: "#C9A84C",
                    }}
                  >
                    Zara Khan
                  </p>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "rgba(245,230,200,0.7)",
                      fontSize: "0.9rem",
                      letterSpacing: "2px",
                    }}
                  >
                    MASTER MEHNDI ARTIST
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 px-4 py-3 rounded-xl shadow-xl z-20"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, #A07830)",
                  color: "#1A0A0E",
                }}
              >
                <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem" }}>
                  8+ Yrs
                </p>
                <p style={{ fontSize: "0.65rem", fontWeight: 600, letterSpacing: "1px" }}>EXPERIENCE</p>
              </div>
            </div>
          </div>

          {/* Right — Bio & Info */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-700" style={{ transitionDelay: "200ms" }}>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1A0A0E", fontSize: "1.2rem", lineHeight: 1.9, fontWeight: 700 }}
            >
              With over 8 years of artistic journey, Zara has transformed thousands of hands into living canvases of beauty. 
              Her style seamlessly blends traditional Indian motifs with contemporary Arabic flairs — creating designs 
              that are timeless yet modern.
            </p>
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#1A0A0E", fontSize: "1.2rem", lineHeight: 1.9, fontWeight: 700 }}
            >
              Trained under master artists in Rajasthan and certified by the All India Henna Association, 
              Zara now serves clients across Chennai and travels pan-India for destination weddings.
            </p>

            {/* Certifications */}
            <div className="space-y-3 mb-8">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "rgba(201, 168, 76, 0.08)", border: "1px solid rgba(201, 168, 76, 0.2)" }}
                >
                  <span className="text-xl">{cert.icon}</span>
                  <div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "#2C1810", fontWeight: 600 }}>
                      {cert.title}
                    </p>
                    <p style={{ fontSize: "0.8rem", color: "#C9A84C", letterSpacing: "1px" }}>{cert.year}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl text-center"
                  style={{
                    background: "linear-gradient(135deg, rgba(107,15,26,0.06), rgba(201,168,76,0.06))",
                    border: "1px solid rgba(201,168,76,0.15)",
                  }}
                >
                  <div className="flex justify-center mb-1">{stat.icon}</div>
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      color: "#6B0F1A",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "0.8rem",
                      color: "#9C7B6A",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
