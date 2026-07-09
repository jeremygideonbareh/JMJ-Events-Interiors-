import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JMJ Events & Interiors | Wedding Planning & Interior Design in Bangalore",
  description:
    "JMJ Events & Interiors in Thathaguni, Bangalore — Expert wedding planning, event management, and interior design services. Transform your spaces and celebrate in style.",
  keywords: [
    "JMJ Events & Interiors",
    "Event Management Bangalore",
    "Wedding Planning Bangalore",
    "Interior Design Bangalore",
    "Thathaguni Events",
    "Home Interiors Bangalore",
  ],
  openGraph: {
    title: "JMJ Events & Interiors",
    description:
      "Expert wedding planning, event management, and interior design in Bangalore.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
