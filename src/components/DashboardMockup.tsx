"use client"; // This component runs on the browser because users can toggle tabs to view different fleet statistics!

/**
 * WELCOME TO THE VIP DASHBOARD (DashboardMockup.tsx)!
 * 
 * What is this file?
 * High-end vehicle owners love analytics! They want to log in and see their car's health,
 * their VIP status points, how many track alignments they've had, and schedule upcoming tunings.
 * This component builds a premium visual mock-up of that customer portal.
 * 
 * How does it work?
 * 1. We display grid boxes (widgets) with stats like Loyalty Tier, Fleet Size, and Total Spent.
 * 2. We use React's `useState` to toggle between two cars in the owner's fleet
 *    (e.g., a Porsche 911 and a Ferrari F8), showing different specs and logs for each!
 * 3. We draw a custom engine performance line chart using SVG (Scalable Vector Graphics). 
 *    Instead of importing heavy chart tools, we paint lines directly using math!
 */

import { useState } from "react";
import { Shield, Award, Calendar, BarChart2, Activity, Settings, Eye, CheckCircle } from "lucide-react";

// Mock data for our VIP customer's garage
const CUSTOMER_FLEET = [
  {
    id: "car1",
    name: "Porsche 911 GT3 RS",
    year: "2024",
    status: "Active - Peak Tune",
    loyaltyTier: "Diamond VIP",
    points: 4850,
    nextService: "July 12, 2026",
    spent: "$3,450",
    engineHealth: 98,
    brakeWear: "15%",
    oilLife: "92%",
    records: [
      { date: "June 18, 2026", type: "Ceramic Detailing", cost: "$1,200", status: "Completed" },
      { date: "May 10, 2026", type: "Stage 2 Calibration", cost: "$1,500", status: "Completed" },
      { date: "April 02, 2026", type: "Dyno Run & Oil Flush", cost: "$750", status: "Completed" },
    ],
    // Coordinates to draw our engine diagnostic chart (represented as SVG coordinates)
    chartPoints: "10,90 40,75 80,82 120,40 160,25 200,35 240,15 280,10",
  },
  {
    id: "car2",
    name: "Ferrari F8 Tributo",
    year: "2023",
    status: "In Detailing Department",
    loyaltyTier: "Diamond VIP",
    points: 4850,
    nextService: "Today, 5:30 PM",
    spent: "$1,800",
    engineHealth: 94,
    brakeWear: "40%",
    oilLife: "65%",
    records: [
      { date: "June 19, 2026", type: "PPF & Ceramic Paint protection", cost: "$1,200", status: "In Progress" },
      { date: "March 15, 2026", type: "Wheel alignment & Balances", cost: "$600", status: "Completed" },
    ],
    chartPoints: "10,85 40,88 80,70 120,55 160,50 200,30 240,42 280,35",
  },
];

export default function DashboardMockup() {
  // 1. Keep track of which vehicle tab is currently selected
  const [activeCarIndex, setActiveCarIndex] = useState(0);
  const activeCar = CUSTOMER_FLEET[activeCarIndex];

  return (
    <div className="w-full glass-card rounded-2xl border border-white/5 overflow-hidden font-sans">
      
      {/* 2. Top Header Bar of the Portal */}
      <div className="p-5 bg-luxury-grey/60 border-b border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-accent-gold/10 flex items-center justify-center border border-accent-gold/20 text-accent-gold">
            <Award className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white">VIP Club Portal</h4>
            <p className="text-[10px] text-slate-400">Welcome back, Alexander V. | Member since 2024</p>
          </div>
        </div>

        {/* Tab Buttons to switch cars in the fleet */}
        <div className="flex space-x-2 bg-luxury-black/60 p-1 rounded-lg border border-white/5">
          {CUSTOMER_FLEET.map((car, idx) => (
            <button
              key={car.id}
              onClick={() => setActiveCarIndex(idx)}
              className={`px-3 py-1.5 rounded text-xs font-semibold font-display uppercase tracking-wider transition-colors ${
                activeCarIndex === idx
                  ? "bg-accent-gold text-luxury-black font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {car.name.split(" ")[0]} {car.name.split(" ")[1]}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Main Dashboard Widgets Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Widget 1: Fleet Info */}
        <div className="bg-luxury-grey/30 border border-white/5 p-4 rounded-xl space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Select Vehicle</span>
          <h5 className="text-sm font-bold text-white font-display uppercase">{activeCar.name}</h5>
          <div className="text-xs text-slate-400">
            <p>Model Year: <span className="text-white font-bold">{activeCar.year}</span></p>
            <p className="mt-1">
              Status:{" "}
              <span className={`font-bold ${activeCar.status.includes("Peak") ? "text-emerald-400" : "text-accent-gold"}`}>
                {activeCar.status}
              </span>
            </p>
          </div>
        </div>

        {/* Widget 2: Loyalty Rewards */}
        <div className="bg-luxury-grey/30 border border-white/5 p-4 rounded-xl space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">VIP Tier Status</span>
          <div className="flex items-center space-x-1.5">
            <Shield className="h-4.5 w-4.5 text-accent-gold shrink-0" />
            <h5 className="text-sm font-bold text-accent-gold font-display uppercase">{activeCar.loyaltyTier}</h5>
          </div>
          <p className="text-xs text-slate-400">
            Club Points: <span className="text-white font-bold">{activeCar.points} pts</span>
          </p>
        </div>

        {/* Widget 3: Schedule Calendar */}
        <div className="bg-luxury-grey/30 border border-white/5 p-4 rounded-xl space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Next Workshop Booking</span>
          <div className="flex items-center space-x-1.5">
            <Calendar className="h-4.5 w-4.5 text-accent-red shrink-0" />
            <h5 className="text-xs font-bold text-white font-mono uppercase">{activeCar.nextService}</h5>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Valet shuttle dispatch scheduled 1-hour prior.
          </p>
        </div>

        {/* Widget 4: Accounting Summary */}
        <div className="bg-luxury-grey/30 border border-white/5 p-4 rounded-xl space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Maintenance Expenses</span>
          <h5 className="text-lg font-bold text-white font-display tracking-wide">{activeCar.spent}</h5>
          <p className="text-xs text-slate-400">
            VIP Discount Applied: <span className="text-emerald-400 font-bold">15% Off</span>
          </p>
        </div>

      </div>

      {/* 4. Sub-sections: Engine health graph & repair ledger */}
      <div className="px-6 pb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column Left (2/3 width on large screens): Visual Health Charts */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-luxury-grey/30 border border-white/5 p-5 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-4 w-4 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Engine Diagnostic Health Map</span>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">{activeCar.engineHealth}% Stability</span>
            </div>

            {/* Custom SVG line graph */}
            <div className="w-full h-32 bg-black/50 border border-white/5 rounded-lg relative overflow-hidden flex items-end">
              {/* Gridlines */}
              <div className="absolute inset-0 flex flex-col justify-between p-2 opacity-5 pointer-events-none">
                <div className="border-b border-white w-full" />
                <div className="border-b border-white w-full" />
                <div className="border-b border-white w-full" />
              </div>

              {/* The SVG curve line representing performance stability */}
              <svg viewBox="0 0 300 100" className="w-full h-full p-2" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Gradient area under the line */}
                <path
                  d={`M 10,100 L ${activeCar.chartPoints} L 280,100 Z`}
                  fill="url(#chartGradient)"
                />
                {/* Glowing line */}
                <polyline
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="2.5"
                  points={activeCar.chartPoints}
                  strokeLinecap="round"
                />
              </svg>
              
              {/* Graph axis markers */}
              <div className="absolute bottom-1.5 left-2.5 right-2.5 flex justify-between text-[8px] text-slate-500 font-mono">
                <span>1,000 RPM</span>
                <span>3,500 RPM</span>
                <span>6,000 RPM</span>
                <span>Redline (8,500 RPM)</span>
              </div>
            </div>

            {/* Health parameters grid */}
            <div className="grid grid-cols-3 gap-3 mt-4 text-center">
              <div className="bg-black/30 border border-white/5 p-2 rounded">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">ECU Oil Temp</span>
                <span className="text-xs font-mono font-bold text-white">92°C (Optimal)</span>
              </div>
              <div className="bg-black/30 border border-white/5 p-2 rounded">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Oil Life Remaining</span>
                <span className="text-xs font-mono font-bold text-white">{activeCar.oilLife}</span>
              </div>
              <div className="bg-black/30 border border-white/5 p-2 rounded">
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Carbon Brake Wear</span>
                <span className="text-xs font-mono font-bold text-amber-400">{activeCar.brakeWear}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Column Right (1/3 width): Past service logs list */}
        <div className="bg-luxury-grey/30 border border-white/5 p-5 rounded-xl flex flex-col">
          <div className="flex items-center space-x-2 mb-4 shrink-0">
            <BarChart2 className="h-4 w-4 text-accent-gold" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">Service Ledger Logs</span>
          </div>

          {/* List of records */}
          <div className="flex-grow space-y-2 overflow-y-auto max-h-[220px] scrollbar-thin">
            {activeCar.records.map((rec, i) => (
              <div key={i} className="p-3 bg-black/40 border border-white/5 rounded-lg flex items-center justify-between">
                <div>
                  <h6 className="text-xs font-bold text-white">{rec.type}</h6>
                  <span className="text-[10px] text-slate-400">{rec.date}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-accent-gold block">{rec.cost}</span>
                  <div className="flex items-center space-x-1 justify-end mt-0.5">
                    <CheckCircle className={`h-3 w-3 ${rec.status === "Completed" ? "text-emerald-400" : "text-accent-gold animate-pulse"}`} />
                    <span className="text-[8px] uppercase font-bold tracking-wider text-slate-400">{rec.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
