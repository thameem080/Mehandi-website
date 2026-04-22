"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Simulated booked & available dates relative to "today"
function getStatus(day: number, month: number, year: number): "booked" | "available" | "limited" | "past" {
  const today = new Date();
  const d = new Date(year, month, day);
  if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return "past";
  // Simulate: weekends mostly booked, mid-week available
  const dow = d.getDay();
  const hash = (day * 7 + month * 13 + year) % 10;
  if (dow === 0 || dow === 6) return hash > 3 ? "booked" : "limited";
  if (hash < 4) return "available";
  if (hash < 7) return "limited";
  return "booked";
}

export default function AvailabilityCalendar() {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
    setSelectedDay(null);
  };

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  const selectedStatus = selectedDay ? getStatus(selectedDay, viewMonth, viewYear) : null;
  const waMsg = selectedDay
    ? `Hi%20Zara!%20I%27d%20like%20to%20book%20a%20mehndi%20appointment%20on%20${selectedDay}%20${MONTHS[viewMonth]}%20${viewYear}.%20Please%20confirm%20your%20availability.`
    : "";

  return (
    <section id="availability" className="py-24 relative overflow-hidden" style={{ background: "#1A0A0E" }}>
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #C9A84C 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p
            className="text-sm tracking-[4px] uppercase mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Availability
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#F5E6C8" }}
          >
            Book Your Date
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto mb-4" />
          <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.6)", fontSize: "1.05rem" }}>
            Check available dates and secure your slot
          </p>
        </div>

        {/* Calendar Card */}
        <div
          className="rounded-3xl overflow-hidden shadow-2xl"
          style={{ border: "1px solid rgba(201,168,76,0.2)", background: "linear-gradient(160deg, #2C1010, #1A0A0E)" }}
        >
          {/* Month Navigator */}
          <div
            className="flex items-center justify-between px-8 py-5"
            style={{ borderBottom: "1px solid rgba(201,168,76,0.15)" }}
          >
            <button
              onClick={prevMonth}
              id="cal-prev-btn"
              className="p-2 rounded-full transition-all duration-200 hover:bg-[rgba(201,168,76,0.15)]"
              style={{ color: "#C9A84C" }}
            >
              <ChevronLeft size={22} />
            </button>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#C9A84C",
                fontSize: "1.4rem",
                fontWeight: 600,
              }}
            >
              {MONTHS[viewMonth]} {viewYear}
            </h3>
            <button
              onClick={nextMonth}
              id="cal-next-btn"
              className="p-2 rounded-full transition-all duration-200 hover:bg-[rgba(201,168,76,0.15)]"
              style={{ color: "#C9A84C" }}
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="p-6">
            {/* Day headers */}
            <div className="grid grid-cols-7 mb-3">
              {DAYS.map((d) => (
                <div
                  key={d}
                  className="text-center py-2 text-xs font-semibold tracking-widest uppercase"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(201,168,76,0.6)" }}
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, idx) => {
                if (!day) return <div key={idx} />;
                const status = getStatus(day, viewMonth, viewYear);
                const isSelected = selectedDay === day;
                const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();

                let bg = "transparent";
                let color = "rgba(245,230,200,0.4)";
                let cursor = "default";
                if (status === "available") { bg = "rgba(34,197,94,0.12)"; color = "#4ade80"; cursor = "pointer"; }
                if (status === "limited") { bg = "rgba(251,191,36,0.12)"; color = "#fbbf24"; cursor = "pointer"; }
                if (status === "booked") { bg = "rgba(239,68,68,0.08)"; color = "rgba(239,68,68,0.45)"; }
                if (isSelected) { bg = "rgba(201,168,76,0.3)"; }
                if (isToday) { color = "#C9A84C"; }

                return (
                  <button
                    key={idx}
                    id={`cal-day-${day}`}
                    disabled={status === "past" || status === "booked"}
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    className="aspect-square flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200 hover:scale-110 relative"
                    style={{ background: bg, color, cursor, fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}
                  >
                    {isToday && (
                      <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                    )}
                    {isSelected && <span className="absolute inset-0 rounded-xl ring-2 ring-[#C9A84C]" />}
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div
            className="flex flex-wrap justify-center gap-6 px-8 py-4"
            style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
          >
            {[
              { color: "#4ade80", label: "Available" },
              { color: "#fbbf24", label: "Limited" },
              { color: "rgba(239,68,68,0.45)", label: "Booked" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: l.color }} />
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "rgba(245,230,200,0.6)",
                    fontSize: "0.85rem",
                  }}
                >
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected date CTA */}
        {selectedDay && selectedStatus && (selectedStatus === "available" || selectedStatus === "limited") && (
          <div
            className="mt-6 p-6 rounded-2xl text-center"
            style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.25)" }}
          >
            <p
              className="mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5E6C8", fontSize: "1.15rem" }}
            >
              You selected{" "}
              <strong style={{ color: "#C9A84C" }}>
                {selectedDay} {MONTHS[viewMonth]} {viewYear}
              </strong>{" "}
              — {selectedStatus === "limited" ? "Only a few slots left!" : "Slots available!"}
            </p>
            <a
              href={`https://wa.me/919344589238?text=${waMsg}`}
              id="cal-book-btn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "linear-gradient(135deg, #25D366, #128C7E)",
                color: "white",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.05rem",
                boxShadow: "0 8px 25px rgba(37,211,102,0.3)",
              }}
            >
              <FaWhatsapp size={18} />
              Confirm This Date on WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
