import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zara Mehndi Art | Luxury Bridal Henna Artist",
  description:
    "Transform your special moments with exquisite Mehndi designs by Zara. Specializing in bridal, Arabic, and traditional henna art. Book your appointment today!",
  keywords:
    "mehndi artist, bridal henna, henna artist, wedding mehndi, arabic mehndi, traditional mehndi, bridal mehndi booking",
  authors: [{ name: "Zara Mehndi Art" }],
  openGraph: {
    title: "Zara Mehndi Art | Luxury Bridal Henna Artist",
    description:
      "Transform your special moments with exquisite Mehndi designs. Specializing in bridal, Arabic, and traditional henna art.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zara Mehndi Art | Luxury Bridal Henna Artist",
    description: "Exquisite Mehndi designs for your special moments.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${greatVibes.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#6B0F1A" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
        {children}
      </body>
    </html>
  );
}
