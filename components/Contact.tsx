"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message and open
    const msg = encodeURIComponent(
      `Hi Zara! My name is ${form.name}.\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/919344589238?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputStyle = {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "1rem",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(201,168,76,0.25)",
    borderRadius: "12px",
    color: "#F5E6C8",
    padding: "12px 16px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden" style={{ background: "#1A0A0E" }}>
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 0% 100%, #C9A84C 0%, transparent 60%),
            radial-gradient(ellipse at 100% 0%, #6B0F1A 0%, transparent 60%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="text-sm tracking-[4px] uppercase mb-3"
            style={{ color: "#C9A84C", fontFamily: "'Cormorant Garamond', serif" }}
          >
            Reach Out
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "#F5E6C8" }}
          >
            Get In Touch
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left — Contact Info */}
          <div>
            <p
              className="mb-8 text-lg leading-relaxed font-bold"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5E6C8", lineHeight: 1.9 }}
            >
              Ready to adorn your special day? Reach out via WhatsApp for the fastest response, 
              or fill the form and Zara will personally get back to you within 24 hours.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-10">
              {[
                {
                  icon: <FaWhatsapp size={20} style={{ color: "#25D366" }} />,
                  label: "WhatsApp",
                  value: "+91 93445 89238",
                  href: "https://wa.me/919344589238",
                },
                {
                  icon: <FaPhone size={20} style={{ color: "#C9A84C" }} />,
                  label: "Phone",
                  value: "+91 93445 89238",
                  href: "tel:+919344589238",
                },
                {
                  icon: <FaEnvelope size={20} style={{ color: "#C9A84C" }} />,
                  label: "Email",
                  value: "zara@zaramehndi.com",
                  href: "mailto:zara@zaramehndi.com",
                },
                {
                  icon: <FaMapMarkerAlt size={20} style={{ color: "#C9A84C" }} />,
                  label: "Location",
                  value: "Chennai, Tamil Nadu (Travel Pan-India)",
                  href: null,
                },
                {
                  icon: <FaInstagram size={20} style={{ color: "#E1306C" }} />,
                  label: "Instagram",
                  value: "@zaramehndiart",
                  href: "https://instagram.com",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.5)", fontSize: "0.8rem", letterSpacing: "1px" }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        style={{ fontFamily: "'Cormorant Garamond', serif", color: "#C9A84C", fontSize: "1.05rem" }}
                        className="hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "#F5E6C8", fontSize: "1.05rem" }}>
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map embed placeholder */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ height: "180px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5866160133465!2d80.2449007153406!3d13.061958690797177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526615b1a0e08f%3A0x6b78f9f60db2dc!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1713787200000!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Zara Mehndi Location"
              />
            </div>
          </div>

          {/* Right — Contact Form */}
          <div
            className="rounded-3xl p-8"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.2)" }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center gap-4">
                <CheckCircle size={56} style={{ color: "#25D366" }} />
                <h3 style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: "1.6rem" }}>
                  Message Sent!
                </h3>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.7)" }}>
                  Opening WhatsApp... Zara will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <h3
                  style={{ fontFamily: "'Playfair Display', serif", color: "#C9A84C", fontSize: "1.5rem", marginBottom: "1.5rem" }}
                >
                  Book a Consultation
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.6)", fontSize: "0.85rem", marginBottom: "6px", display: "block" }}>
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      placeholder="Priya Sharma"
                      value={form.name}
                      onChange={handleChange}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.6)", fontSize: "0.85rem", marginBottom: "6px", display: "block" }}>
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      required
                      placeholder="+91 99999 99999"
                      value={form.phone}
                      onChange={handleChange}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.6)", fontSize: "0.85rem", marginBottom: "6px", display: "block" }}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="priya@email.com"
                    value={form.email}
                    onChange={handleChange}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.6)", fontSize: "0.85rem", marginBottom: "6px", display: "block" }}>
                    Service Required *
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: "pointer" }}
                  >
                    <option value="" style={{ background: "#1A0A0E" }}>Select a service...</option>
                    <option value="Bridal Mehndi" style={{ background: "#1A0A0E" }}>Bridal Mehndi</option>
                    <option value="Party Mehndi" style={{ background: "#1A0A0E" }}>Party Mehndi</option>
                    <option value="Simple Mehndi" style={{ background: "#1A0A0E" }}>Simple Mehndi</option>
                    <option value="Arabic Mehndi" style={{ background: "#1A0A0E" }}>Arabic Mehndi</option>
                    <option value="Corporate Event" style={{ background: "#1A0A0E" }}>Corporate Event</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: "'Cormorant Garamond', serif", color: "rgba(245,230,200,0.6)", fontSize: "0.85rem", marginBottom: "6px", display: "block" }}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your event date, location, and any design preferences..."
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "none" }}
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: "linear-gradient(135deg, #25D366, #128C7E)",
                    color: "white",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.1rem",
                    boxShadow: "0 8px 25px rgba(37,211,102,0.3)",
                  }}
                >
                  <Send size={18} />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
