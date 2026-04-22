"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { X } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Delay appear for polish
    const t = setTimeout(() => setMounted(true), 2000);
    // Show tooltip after appearance
    const t2 = setTimeout(() => setShowTooltip(true), 3500);
    const t3 = setTimeout(() => setShowTooltip(false), 7000);
    return () => { clearTimeout(t); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3"
      style={{ pointerEvents: "none" }}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div
          className="relative rounded-2xl px-4 py-3 shadow-2xl max-w-xs"
          style={{
            background: "white",
            border: "1px solid rgba(37,211,102,0.3)",
            pointerEvents: "auto",
            animation: "slideInRight 0.4s ease-out",
          }}
        >
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center"
          >
            <X size={10} className="text-gray-500" />
          </button>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "0.95rem",
              color: "#2C1810",
              lineHeight: 1.5,
            }}
          >
            Hi! Book your <strong>Bridal Mehndi</strong> now!
          </p>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem", color: "#9C7B6A" }}>
            Typically replies within minutes
          </p>
          {/* Caret */}
          <div
            className="absolute -bottom-2 right-6 w-4 h-4 rotate-45"
            style={{ background: "white", borderRight: "1px solid rgba(37,211,102,0.3)", borderBottom: "1px solid rgba(37,211,102,0.3)" }}
          />
        </div>
      )}

      {/* Main WhatsApp button */}
      <a
        id="floating-whatsapp-btn"
        href="https://wa.me/919344589238?text=Hi%20Zara!%20I%27d%20like%20to%20book%20a%20mehndi%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
        style={{
          background: "linear-gradient(135deg, #25D366, #128C7E)",
          pointerEvents: "auto",
          boxShadow: "0 8px 30px rgba(37,211,102,0.5)",
        }}
        onClick={() => setShowTooltip(false)}
      >
        <FaWhatsapp size={28} className="text-white" />
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping"
          style={{ background: "rgba(37,211,102,0.35)" }}
        />
      </a>
    </div>
  );
}
