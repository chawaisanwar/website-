"use client"; // This component runs on the browser because users type search words and click filter buttons!

/**
 * WELCOME TO THE SERVICE MENU (page.tsx inside src/app/services)!
 * 
 * What is this file?
 * This page displays a beautiful digital menu of all the work we perform in our workshop.
 * To make it easy for users, we've added a search bar and category filters (like Tuning, Repairs, Detailing).
 * 
 * How does it work?
 * 1. We store our service list in an array called `SERVICES_LIST`.
 * 2. We use React's `useState` to save the search keyword (`searchQuery`) and the chosen category (`activeCategory`).
 * 3. We filter: Only show services that match the category AND have the search word in their name or description!
 * 4. We map through the filtered services to render beautiful cards with animative hover states.
 */

import { useState } from "react";
import Link from "next/link";
import { Search, ChevronRight, Wrench, ShieldCheck, Flame, Gauge, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Our master list of luxury services
const SERVICES_LIST = [
  {
    id: "oil",
    name: "Synthetic Oil & Filtration Service",
    category: "Maintenance",
    price: "$180",
    time: "1.5 Hours",
    desc: "Premium Motul or Mobil 1 synthetic oil flush, factory filter swap, and a 45-point health inspection.",
    icon: Wrench,
  },
  {
    id: "tires",
    name: "Laser Track Alignment & Balance",
    category: "Maintenance",
    price: "$250",
    time: "2 Hours",
    desc: "Precision digital multi-axis alignment set for high-speed track stability or highway cruise comfort.",
    icon: Gauge,
  },
  {
    id: "repairs",
    name: "Major Component Repairs & Rebuilds",
    category: "Repairs",
    price: "Custom Quote",
    time: "Varies",
    desc: "Expert repairs on dual-clutch transmissions, engine seals, carbon-ceramic brakes, and electronic dampers.",
    icon: Wrench,
  },
  {
    id: "tuning",
    name: "Stage 1 & 2 ECU/TCU Calibration",
    category: "Tuning",
    price: "$950",
    time: "3 Hours",
    desc: "Dyno-mapped computer software adjustments that extract safe torque and horsepower from turbo engines.",
    icon: Flame,
  },
  {
    id: "modifications",
    name: "Suspension & Exhaust Upgrades",
    category: "Tuning",
    price: "$1,100+",
    time: "4+ Hours",
    desc: "Installation of custom titanium slip-on exhausts, lowering springs, and adjustable coilovers.",
    icon: Flame,
  },
  {
    id: "ceramic",
    name: "PPF & Multi-Stage Ceramic Shielding",
    category: "Detailing",
    price: "$1,200",
    time: "2 Days",
    desc: "Full paint correction followed by advanced ceramic sealants or self-healing Paint Protection Film.",
    icon: ShieldCheck,
  },
  {
    id: "wash",
    name: "Concierge Detailing & Leather Restores",
    category: "Detailing",
    price: "$220",
    time: "3 Hours",
    desc: "Multi-bucket hand wash, decontamination, and organic feed conditioner treatment for leather seats.",
    icon: Sparkles,
  },
];

const CATEGORIES = ["All", "Maintenance", "Repairs", "Tuning", "Detailing"];

export default function ServicesPage() {
  // States to keep track of user options
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter logic: Check category AND search text match!
  const filteredServices = SERVICES_LIST.filter((service) => {
    const matchesCategory = activeCategory === "All" || service.category === activeCategory;
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Title */}
      <div className="text-center space-y-4 mb-12">
        <span className="text-[10px] uppercase font-bold tracking-widest text-accent-gold">Our Capabilities</span>
        <h1 className="text-3xl sm:text-5xl font-display font-black uppercase text-white tracking-wider">
          Workshop Services
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto font-sans leading-relaxed">
          Search or filter our catalog of precision modifications, certified mechanical care, and detailing.
        </p>
        <div className="h-1 w-16 bg-accent-gold mx-auto mt-2" />
      </div>

      {/* FILTER & SEARCH CONTROL BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-luxury-charcoal/40 p-4 rounded-xl border border-white/5 mb-10">
        
        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-display uppercase tracking-widest font-bold transition-all ${
                activeCategory === cat
                  ? "bg-accent-gold text-luxury-black"
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar Input */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search catalog..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-luxury-grey/60 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-gold/45"
          />
        </div>

      </div>

      {/* SERVICES GRID */}
      {filteredServices.length > 0 ? (
        // AnimatePresence helps animate list entry / removal
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const ServiceIcon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-xl p-6 flex flex-col justify-between hover:border-accent-gold/30 hover:shadow-[0_8px_30px_rgba(212,175,55,0.06)] transition-all duration-300"
                >
                  <div>
                    {/* Header: Icon & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-10 w-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
                        <ServiceIcon className="h-5 w-5" />
                      </div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                        {service.category}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="font-display text-base font-bold text-white uppercase tracking-wider mb-2">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  {/* Pricing and Booking Button */}
                  <div className="border-t border-white/5 pt-4 mt-auto flex items-center justify-between">
                    <div>
                      <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold">Standard cost</span>
                      <span className="text-sm font-mono font-bold text-accent-gold">{service.price}</span>
                      <span className="text-[10px] text-slate-500 ml-1.5 font-mono">({service.time})</span>
                    </div>

                    <Link
                      href={`/booking?service=${service.id}`}
                      className="px-4 py-2 bg-white/5 border border-white/10 hover:border-accent-gold/50 hover:bg-accent-gold hover:text-luxury-black rounded-lg text-xs font-display uppercase tracking-widest font-bold flex items-center space-x-1.5 transition-all duration-300"
                    >
                      <span>Book</span>
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-20 bg-luxury-charcoal/20 border border-dashed border-white/5 rounded-2xl">
          <p className="text-sm text-slate-500 font-sans">
            No capabilities match your criteria. Try searching "tuning" or select "All".
          </p>
        </div>
      )}

    </div>
  );
}
