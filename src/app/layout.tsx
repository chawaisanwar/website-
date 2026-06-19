import type { Metadata } from "next"; // Types to write SEO details
import "@/app/globals.css"; // Imports the stylesheet paint box we built
import Navbar from "@/components/Navbar"; // Imports our nav steering wheel
import Footer from "@/components/Footer"; // Imports our footer bumper
import ScrollToTop from "@/components/ScrollToTop"; // Imports our top scroll rocket

/**
 * WELCOME TO THE CAR SHELL (layout.tsx)!
 * 
 * What is this file?
 * If pages (like Home, Booking, Services) are the engine, seats, and steering wheel,
 * `layout.tsx` is the shiny metal shell of the car. It holds everything together!
 * Every single page on our website uses this layout automatically.
 * 
 * How does it work?
 * 1. It sets up the HTML framework (the outline) of the website.
 * 2. It sets up the SEO metadata (the description Google reads to understand our site).
 * 3. It places the Navbar at the very top, the child pages in the middle, and the Footer at the bottom.
 * 4. It embeds our ScrollToTop floating rocket.
 */

// This is the SEO configuration.
// It is read by search engines like Google to show descriptions in search results!
export const metadata: Metadata = {
  title: "AutoElite Garage | Premium Luxury Automotive Services",
  description: "Experience premium automotive care at AutoElite Garage. Specializing in supercar tuning, repairs, luxury modifications, ceramic coatings, and concierge detailing.",
  keywords: ["supercar tuning", "luxury garage", "auto repairs", "ceramic coating", "exotic car detailing"],
  authors: [{ name: "AutoElite Garage Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children, // This represents whichever page the user is looking at (like Home or About)!
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // "lang=en" tells the browser we are writing in English
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen flex flex-col bg-luxury-black text-slate-100 selection:bg-accent-gold/30 selection:text-white">
        
        {/* 1. The Sticky Navbar is always displayed at the top! */}
        <Navbar />

        {/* 2. The Main Content area. "flex-grow" makes it push the footer down if the page is empty! */}
        <main className="flex-grow pt-24 md:pt-28">
          {children}
        </main>

        {/* 3. The Footer is always displayed at the bottom! */}
        <Footer />

        {/* 4. The ScrollToTop floating button! */}
        <ScrollToTop />
        
      </body>
    </html>
  );
}
