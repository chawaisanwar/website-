"use client"; // This page uses browser triggers, like clicking the mobile menu!

/**
 * WELCOME TO THE CONTROL PANEL (Navbar.tsx)!
 * 
 * What is this file?
 * The Navbar (Navigation Bar) is like the steering wheel of a sports car. 
 * It sits at the top of every page and lets visitors quickly steer to different pages:
 * Home, Services, Booking, About, Gallery, and Contact.
 * 
 * How does it work?
 * 1. We display a horizontal list of links on big screens (laptops).
 * 2. On tiny screens (smartphones), we hide the links and show a "hamburger menu" button (three lines).
 *    Clicking it slides out a beautiful side menu using Framer Motion!
 * 3. We check the current page path (e.g. `/services`) and draw a gold highlight under it so the user knows where they are!
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Tells us which page we are on
import { Menu, X, Shield, Activity } from "lucide-react"; // Import nice icons
import { motion, AnimatePresence } from "framer-motion"; // Import animations

// This is a list of links we want in our menu
const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Booking", href: "/booking" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  // 1. Is the mobile sidebar open? false = closed, true = open
  const [isOpen, setIsOpen] = useState(false);
  
  // 2. Has the user scrolled down? If yes, we make the navbar background darker so it's readable.
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname(); // Gets the current address (e.g., "/about")

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);  // User scrolled down, darken navbar
      } else {
        setScrolled(false); // User is at the top, transparent navbar
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Closes the menu when the user clicks a link (so they see the new page clearly!)
  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? "bg-luxury-black/85 backdrop-blur-md border-b border-white/5 py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO: Clicking this takes you home */}
          <Link href="/" className="flex items-center space-x-2 group" onClick={closeMenu}>
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-racing-red text-white shadow-[0_0_15px_rgba(225,29,72,0.5)] transition-transform group-hover:scale-105">
              <Shield className="h-6 w-6 stroke-[2]" />
              <Activity className="absolute h-3 w-3 text-accent-gold bottom-1 right-1 animate-pulse" />
            </div>
            <div>
              <span className="font-display text-xl font-black uppercase tracking-wider text-white">
                AutoElite
              </span>
              <span className="font-display text-xs block font-bold text-accent-gold tracking-widest -mt-1 uppercase">
                Garage
              </span>
            </div>
          </Link>

          {/* DESKTOP MENU: Only visible on larger screens (md and above) */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-display text-sm font-semibold uppercase tracking-wider transition-colors duration-300 hover:text-white ${
                    isActive ? "text-accent-gold" : "text-slate-400"
                  }`}
                >
                  {link.name}
                  {/* If this link is active, draw a tiny gold line under it! */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLinkLine"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Quick Action Button: Book Now */}
            <Link
              href="/booking"
              className="btn-gold px-5 py-2 rounded-md font-display text-xs uppercase tracking-wider"
            >
              Book Now
            </Link>
          </div>

          {/* HAMBURGER TOGGLE: Only visible on mobile/tablets */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white p-2"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER: Slides down when isOpen is true */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-b border-white/5 bg-luxury-charcoal/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    className={`block px-3 py-2 rounded-md font-display text-base font-bold uppercase tracking-wider transition-colors ${
                      isActive 
                        ? "bg-white/5 text-accent-gold border-l-2 border-accent-gold" 
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              <Link
                href="/booking"
                onClick={closeMenu}
                className="block text-center btn-gold py-3 rounded-md font-display text-sm uppercase tracking-wider font-bold mt-4"
              >
                Book Service
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
