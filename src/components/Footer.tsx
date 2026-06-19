"use client"; // This component has a newsletter form that users can submit!

/**
 * WELCOME TO THE BASEMENT (Footer.tsx)!
 * 
 * What is this file?
 * The Footer is the bottom-most part of the webpage. Just like the bumper of a car,
 * it closes the layout nicely. It contains contact details, business hours,
 * links to social media, and an input box where users can subscribe to our newsletter!
 * 
 * How does it work?
 * 1. We display a 4-column layout on computers that collapses into a single column on phones.
 * 2. We use React's `useState` in the newsletter input box.
 *    If the user enters a valid email and clicks "Subscribe", we validate it and show a success message!
 */

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Camera, MessageCircle, Globe, ShieldCheck } from "lucide-react";
import { isValidEmail } from "@/lib/validation"; // Import email validator we wrote!

export default function Footer() {
  // States to keep track of newsletter input
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  // This runs when someone clicks the "Subscribe" button
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the browser from reloading the page
    
    if (!email) {
      setStatus("error");
      setMessage("Please write your email address first!");
      return;
    }

    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Oops! That doesn't look like a valid email address.");
      return;
    }

    // Simulate sending to database!
    setStatus("success");
    setMessage("Awesome! Welcome to the elite squad. Check your inbox soon!");
    setEmail(""); // Clear the input box
  };

  return (
    <footer className="relative border-t border-white/5 bg-luxury-charcoal/80 backdrop-blur-md pt-16 pb-8">
      {/* Decorative metal shine element */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-gold/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: 4 columns on large screens, 2 on medium, 1 on small */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-display text-2xl font-black uppercase tracking-wider text-white">
                AutoElite
              </span>
              <span className="font-display text-sm font-bold text-accent-gold uppercase tracking-wider">
                Garage
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing premium automotive services, high-end calibrations, modifications, and luxury detailing for supercars and exotic sports cars.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="h-9 w-9 rounded-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-accent-gold hover:border-accent-gold/50 transition-colors" aria-label="Globe">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-accent-gold hover:border-accent-gold/50 transition-colors" aria-label="Camera">
                <Camera className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 rounded-md border border-white/10 flex items-center justify-center text-slate-400 hover:text-accent-gold hover:border-accent-gold/50 transition-colors" aria-label="MessageCircle">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-accent-gold transition-colors">Home Page</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent-gold transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-accent-gold transition-colors">Book an Appointment</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent-gold transition-colors">About the Garage</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-accent-gold transition-colors">Visual Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-gold transition-colors">Get in Touch</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Info */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Info
            </h3>
            <div className="flex items-start space-x-3 text-sm text-slate-400">
              <MapPin className="h-5 w-5 text-accent-gold shrink-0 mt-0.5" />
              <span>100 Elite Highway, Performance District, C100</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-slate-400">
              <Phone className="h-5 w-5 text-accent-gold shrink-0" />
              <span>+1 (555) 019-9110</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-slate-400">
              <Mail className="h-5 w-5 text-accent-gold shrink-0" />
              <span>concierge@autoelitegarage.com</span>
            </div>
            <div className="flex items-start space-x-3 text-sm text-slate-400">
              <Clock className="h-5 w-5 text-accent-gold shrink-0 mt-0.5" />
              <div>
                <p>Mon - Sat: 8:00 AM - 6:00 PM</p>
                <p className="text-xs text-slate-500">Closed Sundays</p>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Elite newsletter
            </h3>
            <p className="text-slate-400 text-sm">
              Subscribe to receive track-day announcements, tuning packages, and maintenance specials.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Enter email..."
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle"); // Clear warning if they type again
                  }}
                  className="w-full px-3 py-2 text-sm bg-luxury-grey/60 border border-white/10 rounded-l-md text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold/50"
                />
                <button
                  type="submit"
                  className="btn-gold px-4 rounded-r-md text-xs uppercase tracking-wider"
                >
                  Join
                </button>
              </div>

              {/* Status Alert Message */}
              {status !== "idle" && (
                <div
                  className={`text-xs p-2 rounded flex items-center space-x-1 ${
                    status === "success" 
                      ? "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20" 
                      : "bg-rose-950/40 text-rose-400 border border-rose-500/20"
                  }`}
                >
                  {status === "success" && <ShieldCheck className="h-3.5 w-3.5 shrink-0" />}
                  <span>{message}</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Footer Sub-bar */}
        <div className="border-t border-white/5 pt-8 mt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AutoElite Garage. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility Standards</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
