import type { Metadata } from "next";
import { Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";
import { LanguageProvider } from "../context/LanguageProvider";
import { SmoothScroll } from "../components/SmoothScroll";
import "./globals.css";
import "lenis/dist/lenis.css";

const bebasFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const arabicFont = localFont({
  src: "../assets/language/aligarh-arabic-free-personal-use.medium.otf",
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noir Atelier",
  description: "Premium creative agency landing page starter built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bebasFont.variable} ${arabicFont.variable} bg-canvas text-ink`}>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <LanguageProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
