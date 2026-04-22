"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride · Chennai",
    rating: 5,
    text: "Zara's work is absolutely divine! My bridal mehndi was the most complimented thing at my wedding. She hid my husband's name so cleverly — even he couldn't find it! The design lasted for 3 weeks with a gorgeous dark color.",
    image: "/images/profile_priya.png",
    event: "Bridal Mehndi",
  },
  {
    id: 2,
    name: "Nisha Kapoor",
    role: "Client · Coimbatore",
    rating: 5,
    text: "I booked Zara for my cousin's sangeet and the whole family was blown away. She's incredibly fast without compromising quality, and the Arabic designs she created were so elegant. Will definitely book again!",
    image: "/images/profile_nisha.png",
    event: "Sangeet Ceremony",
  },
  {
    id: 3,
    name: "Aisha Mirza",
    role: "Bride · Madurai",
    rating: 5,
    text: "From the first consultation to the final design, Zara was professional and talented beyond words. She traveled all the way for my destination wedding in Udaipur and delivered nothing short of a masterpiece.",
    image: "/images/profile_aisha.png",
    event: "Destination Bridal",
  },
  {
    id: 4,
    name: "Kavya Reddy",
    role: "Client · Trichy",
    rating: 5,
    text: "The henna smell was pleasant and the color came out incredibly deep — almost black! Zara's attention to detail is unmatched. She remembered my preferences from our call and incorporated them perfectly.",
    image: "/images/profile_kavya.png",
    event: "Party Mehndi",
  },
  {
    id: 5,
    name: "Fatima Al-Hassan",
    role: "Client · Salem",
    rating: 5,
    text: "Zara did beautiful Gulf Arabic patterns for me. She understood exactly the style I wanted without me even having to explain much. Super hygienic cones, natural ingredients. Highly recommend her!",
    image: "/images/profile_fatima.png",
    event: "Arabic Mehndi",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    (current - 1 + testimonials.length) % testimonials.length,
    current,
    (current + 1) % testimonials.length,
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden" style={{ background: "#FDF8F0" }}>
      {/* Background decorative */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #C9A84C, transparent)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #6B0F1A, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="text-sm tracking-[4px] uppercase mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Love Stories
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#2C1810" }}
          >
            Happy Clients
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto mb-6" />
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "#9C7B6A", fontSize: "1.1rem" }}>
            500+ brides and counting — see what they say
          </p>
        </div>

        {/* Desktop Carousel — 3 cards visible */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-3 gap-6 items-center">
            {visible.map((idx, pos) => {
              const t = testimonials[idx];
              const isCenter = pos === 1;
              return (
                <div
                  key={t.id}
                  className="rounded-3xl p-7 transition-all duration-500"
                  style={{
                    background: isCenter
                      ? "linear-gradient(160deg, #2C1010, #1A0A0E)"
                      : "white",
                    border: isCenter
                      ? "1px solid rgba(201,168,76,0.3)"
                      : "1px solid rgba(201,168,76,0.15)",
                    boxShadow: isCenter
                      ? "0 20px 60px rgba(107,15,26,0.4)"
                      : "0 4px 20px rgba(0,0,0,0.06)",
                    transform: isCenter ? "scale(1.04)" : "scale(0.97)",
                    opacity: isCenter ? 1 : 0.75,
                  }}
                >
                  <Quote
                    size={28}
                    className="mb-4 opacity-40"
                    style={{ color: isCenter ? "#C9A84C" : "#9C7B6A" }}
                  />
                  <p
                    className="mb-5 leading-relaxed"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: isCenter ? "rgba(245,230,200,0.85)" : "#5C3D30",
                      fontSize: "1.05rem",
                      fontStyle: "italic",
                    }}
                  >
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="#C9A84C" style={{ color: "#C9A84C" }} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center relative shadow-md"
                      style={{ border: "2px solid rgba(201,168,76,0.3)" }}
                    >
                      <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Playfair Display', serif", color: isCenter ? "#C9A84C" : "#2C1810", fontWeight: 600 }}>
                        {t.name}
                      </p>
                      <p style={{ fontFamily: "'Cormorant Garamond', serif", color: isCenter ? "rgba(245,230,200,0.5)" : "#9C7B6A", fontSize: "0.85rem" }}>
                        {t.role} · {t.event}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile — single card */}
        <div className="md:hidden">
          <div
            className="rounded-3xl p-7"
            style={{
              background: "linear-gradient(160deg, #2C1010, #1A0A0E)",
              border: "1px solid rgba(201,168,76,0.3)",
              boxShadow: "0 20px 60px rgba(107,15,26,0.4)",
            }}
          >
            <Quote size={28} className="mb-4 opacity-40" style={{ color: "#C9A84C" }} />
            <p
              className="mb-5 leading-relaxed"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.85)", fontSize: "1.05rem", fontStyle: "italic" }}
            >
              &ldquo;{testimonials[current].text}&rdquo;
            </p>
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} size={14} fill="#C9A84C" style={{ color: "#C9A84C" }} />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center relative shadow-md" style={{ border: "2px solid rgba(201,168,76,0.3)" }}>
                <Image src={testimonials[current].image} alt={testimonials[current].name} fill className="object-cover" />
              </div>
              <div>
                <p style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontWeight: 600 }}>
                  {testimonials[current].name}
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.5)", fontSize: "0.85rem" }}>
                  {testimonials[current].role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            id="testimonial-prev-btn"
            onClick={prev}
            className="p-3 rounded-full transition-all duration-200 hover:scale-110"
            style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C" }}
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                id={`testimonial-dot-${i}`}
                onClick={() => setCurrent(i)}
                className="transition-all duration-300"
                style={{
                  width: i === current ? "28px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === current ? "#C9A84C" : "rgba(201,168,76,0.3)",
                }}
              />
            ))}
          </div>

          <button
            id="testimonial-next-btn"
            onClick={next}
            className="p-3 rounded-full transition-all duration-200 hover:scale-110"
            style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C" }}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
