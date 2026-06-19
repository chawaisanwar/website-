"use client"; // Runs on browser to support scroll animations and FAQ accordion clicks!

/**
 * WELCOME TO THE SHOWROOM (page.tsx)!
 * 
 * What is this file?
 * This is the Home page of our AutoElite Garage website! It is the landing page—the first thing
 * clients see when they visit our address.
 * 
 * How does it work?
 * 1. It acts as an orchestrator. It imports all the cool widgets we wrote (like the CostEstimator,
 *    ServiceTracker, and LiveChat) and layers them in clean vertical sections.
 * 2. It contains sections for:
 *    - Fullscreen Hero header (with glowing buttons and premium sports car imagery).
 *    - Featured Services quick cards.
 *    - Why Choose Us (technical details with icons).
 *    - Animated Counters (statistics).
 *    - Interactive Garage Tools (Estimator, Tracker, and Dashboard).
 *    - Testimonials slider.
 *    - Luxury Brand logos list.
 *    - FAQ Accordion (interactive drop-downs).
 *    - Live Concierge Chatbot.
 */

import { useState } from "react";
import Link from "next/link";
import { Wrench, ShieldCheck, Flame, Compass, HelpCircle, Check, ArrowRight, Star, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Import our custom widgets!
import AnimatedCounter from "@/components/AnimatedCounter";
import CostEstimator from "@/components/CostEstimator";
import ServiceTracker from "@/components/ServiceTracker";
import DashboardMockup from "@/components/DashboardMockup";
import Testimonials from "@/components/Testimonials";
import LiveChat from "@/components/LiveChat";

// Luxury Brand Partner names
const BRAND_PARTNERS = [
  { name: "PORSCHE", style: "text-slate-200 tracking-[0.25em]" },
  { name: "FERRARI", style: "text-amber-500 tracking-[0.2em] font-serif font-bold italic" },
  { name: "LAMBORGHINI", style: "text-slate-400 tracking-[0.3em] font-black" },
  { name: "MCLAREN", style: "text-orange-500 tracking-[0.15em] font-bold" },
  { name: "ASTON MARTIN", style: "text-emerald-500 tracking-[0.2em]" },
  { name: "AUDI SPORT", style: "text-rose-600 tracking-[0.1em] font-mono font-black" },
];

// Reusable service cards list
const FEATURED_SERVICES = [
  {
    title: "Stage ECU Calibration",
    desc: "Extract peak engine output via custom dyno-mapped software calibrations.",
    icon: Flame,
    color: "text-rose-500",
  },
  {
    title: "PPF & Ceramic Coatings",
    desc: "Defend paint from high-speed track chips with self-healing films.",
    icon: ShieldCheck,
    color: "text-amber-400",
  },
  {
    title: "Laser Track Alignments",
    desc: "Precision toe and camber adjustment tuned for track-day downforce.",
    icon: Compass,
    color: "text-emerald-400",
  },
];

// FAQ Accordion items
const FAQ_ITEMS = [
  {
    question: "Do you only work on luxury and supercars?",
    answer: "While we specialize in high-end exotics (such as Porsche, Ferrari, Lamborghini, McLaren, and Aston Martin), we also offer high-performance tuning, diagnostics, and routine synthetic oil servicing for all premium sports cars (BMW M, Mercedes AMG, Audi RS).",
  },
  {
    question: "What is an ECU calibration, and will it void my vehicle warranty?",
    answer: "ECU (Engine Control Unit) calibration optimizes your car's fuel injectors, ignition timing, and boost parameters to gain horsepower safely. While factory dealers flag custom maps, our Stage 1 calibrations remain within safe engine limits, and we can revert your software to stock at any time.",
  },
  {
    question: "How long does a multi-stage ceramic coating take to cure?",
    answer: "A complete PPF and Ceramic Coating package takes approximately 48 to 72 hours. This includes careful paint correction (polishing out scratches) and a 24-hour curing stage under infrared lights to ensure a hard glass-like shield.",
  },
  {
    question: "Can I book a track trackday alignment session?",
    answer: "Yes! We offer track alignment sessions using advanced laser systems. We calibrate camber, caster, and toe-in for specific race tracks. You can schedule this directly using our Booking Wizard.",
  },
];

export default function HomePage() {
  // FAQ accordion open/close state. Keeps track of which FAQ index is open (-1 means all closed)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="relative min-h-screen">
      
      {/* 1. HERO SECTION: Fullscreen simulated parallax banner with racing theme */}
      <section className="relative h-[90vh] md:h-[95vh] flex items-center justify-center overflow-hidden bg-black">
        {/* Parallax background overlay using CSS gradients to look like a dark racing grid */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.15),transparent_60%)] opacity-70" />
        <div className="absolute inset-0 z-0 carbon-pattern opacity-40" />

        {/* Abstract metallic lines simulation representing headlights zoom */}
        <div className="absolute top-[20%] left-[-10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-rose-500/20 to-transparent rotate-12" />
        <div className="absolute top-[60%] left-[-10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-accent-gold/20 to-transparent -rotate-12" />

        {/* Content Box */}
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center space-y-6">
          
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full"
          >
            <Star className="h-4 w-4 fill-accent-gold text-accent-gold" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">ISO-9001 Certified Tuning Workshop</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight uppercase leading-tight"
          >
            Engineering <br />
            <span className="text-metallic bg-gradient-to-r from-white via-slate-200 to-slate-400">Peak Performance</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-relaxed font-sans"
          >
            AutoElite Garage delivers specialized ECU recalibration, track setup alignments, custom modifications, and museum-grade ceramic detailing for supercars and exotic racing models.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              href="/booking"
              className="btn-gold w-full sm:w-auto px-8 py-3.5 rounded-lg flex items-center justify-center space-x-2 font-display text-xs uppercase tracking-widest font-bold"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4 text-luxury-black stroke-[2.5]" />
            </Link>
            
            <Link
              href="/services"
              className="btn-silver-outline w-full sm:w-auto px-8 py-3.5 rounded-lg font-display text-xs uppercase tracking-widest font-bold"
            >
              Explore Services
            </Link>
          </motion.div>

        </div>

        {/* Scroll-down prompt */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-500 text-[10px] uppercase font-bold tracking-widest animate-bounce">
          <span>Scroll to Explore</span>
          <ChevronDown className="h-4 w-4 text-accent-gold mt-1" />
        </div>
      </section>

      {/* 2. STATS SECTION: Animated Counters */}
      <section className="relative py-12 bg-luxury-charcoal/90 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-display font-black text-accent-gold">
                <AnimatedCounter target={1500} suffix="+" />
              </div>
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-slate-400">Supercars Tuned</p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-display font-black text-accent-gold">
                <AnimatedCounter target={25} suffix="+" />
              </div>
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-slate-400">Master Technicians</p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-display font-black text-accent-gold">
                <AnimatedCounter target={99} suffix=".8%" />
              </div>
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-slate-400">Dyno Accuracy</p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-display font-black text-accent-gold">
                <AnimatedCounter target={12} suffix=" Mth" />
              </div>
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-slate-400">Warranty Included</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES SECTION */}
      <section className="py-20 bg-luxury-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-2 mb-16">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent-red">Elite Workmanship</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black uppercase text-white tracking-wider">Featured Capabilities</h2>
            <div className="h-1 w-12 bg-accent-red mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((serv, index) => {
              const Icon = serv.icon;
              return (
                <div key={index} className="glass-card glass-card-hover rounded-xl p-6 relative overflow-hidden group">
                  <div className="h-12 w-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:text-accent-gold transition-colors duration-300">
                    <Icon className="h-6 w-6 stroke-[1.8]" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider mb-2">{serv.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-sans">{serv.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. INTERACTIVE GARAGE WIDGETS SECTION */}
      <section className="py-20 bg-luxury-charcoal/40 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.06),transparent_50%)] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent-gold">Interactive Utilities</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black uppercase text-white tracking-wider">Configure & Track Live</h2>
            <div className="h-1 w-12 bg-accent-gold mx-auto mt-2" />
          </div>

          {/* Row 1: Cost Estimator & Vehicle Tracker */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <CostEstimator />
            <ServiceTracker />
          </div>

          {/* Row 2: Client Portal Mockup Demonstration */}
          <div className="space-y-6 pt-6">
            <div className="text-center md:text-left">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Live Client Experience Mockup</span>
              <h3 className="text-2xl font-display font-black uppercase text-white tracking-wider mt-1">Client Dashboard Portal</h3>
            </div>
            <DashboardMockup />
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="py-20 bg-luxury-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-accent-red">The Garage Standard</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black uppercase text-white tracking-wider">Uncompromising Elite Performance</h2>
              
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                Our modern laboratory workshop operates under strict climate-controlled conditions to guarantee perfection for composite, carbon-fiber, and metallic finishes. We employ top-tier specialists trained directly by luxury manufacturers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center space-x-2.5">
                  <div className="h-5 w-5 rounded bg-emerald-950 flex items-center justify-center text-emerald-400">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">100% Track Day Validation</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="h-5 w-5 rounded bg-emerald-950 flex items-center justify-center text-emerald-400">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">Climate-Controlled Booths</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="h-5 w-5 rounded bg-emerald-950 flex items-center justify-center text-emerald-400">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">Official OEM Scanners</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <div className="h-5 w-5 rounded bg-emerald-950 flex items-center justify-center text-emerald-400">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">Valet Pick-up & Delivery</span>
                </div>
              </div>
            </div>

            {/* Dynamic visual grid showcasing high-end sports car values */}
            <div className="grid grid-cols-2 gap-4">
              <div className="h-44 rounded-xl border border-white/5 bg-luxury-grey/30 p-5 flex flex-col justify-end">
                <Wrench className="h-8 w-8 text-accent-gold mb-4" />
                <span className="font-display font-bold text-xs text-white uppercase tracking-widest">Master Tuning</span>
                <span className="text-[10px] text-slate-400 mt-1">Calibrated for downforce and redlines.</span>
              </div>
              <div className="h-44 rounded-xl border border-white/5 bg-luxury-grey/30 p-5 flex flex-col justify-end mt-6">
                <ShieldCheck className="h-8 w-8 text-rose-500 mb-4" />
                <span className="font-display font-bold text-xs text-white uppercase tracking-widest">Guaranteed Seal</span>
                <span className="text-[10px] text-slate-400 mt-1">Full structural backing on work.</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. TESTIMONIALS CAROUSEL */}
      <section className="py-20 bg-luxury-charcoal/40 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent-gold">Client Reports</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black uppercase text-white tracking-wider">Trusted by Enthusiasts</h2>
            <div className="h-1 w-12 bg-accent-gold mx-auto mt-2" />
          </div>

          <Testimonials />

        </div>
      </section>

      {/* 7. BRAND PARTNERS */}
      <section className="py-12 bg-luxury-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block mb-6">SUPPORTED PLATFORMS</span>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {BRAND_PARTNERS.map((brand, i) => (
              <div key={i} className={`font-display text-base font-black ${brand.style} opacity-40 hover:opacity-100 transition-opacity duration-300`}>
                {brand.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-20 bg-luxury-black/90">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-2 mb-12">
            <HelpCircle className="h-7 w-7 text-accent-gold mx-auto" />
            <h2 className="text-2xl sm:text-3xl font-display font-black uppercase text-white tracking-wider">Tuning & Service FAQ</h2>
            <div className="h-1 w-12 bg-accent-gold mx-auto mt-2" />
          </div>

          {/* Accordion container */}
          <div className="space-y-3.5">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={index} className="glass-card rounded-lg overflow-hidden border border-white/5">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between font-display text-sm font-semibold uppercase tracking-wider text-white hover:text-accent-gold transition-colors duration-300"
                  >
                    <span>{faq.question}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-xs sm:text-sm text-slate-400 font-sans leading-relaxed border-t border-white/5 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. LIVE CONCIERGE CHATBOT WIDGET MOUNT */}
      <LiveChat />

    </div>
  );
}
