"use client"; // This component runs on the browser because users write codes and search for them!

/**
 * WELCOME TO THE VEHICLE GPS TRACKER (ServiceTracker.tsx)!
 * 
 * What is this file?
 * When you drop your supercar at a garage, you want to know exactly what is happening to it!
 * Is it getting its oil changed? Is it being tested on the dyno? Or is it ready for pickup?
 * This component acts like a package tracker for your car. You type in a ticket code (like "ELITE-911"),
 * and it displays a nice timeline chart showing the car's current department.
 * 
 * How does it work?
 * 1. We store a fake list of cars currently in the workshop in a dictionary.
 * 2. The user types a code into the input field.
 * 3. If the code matches, we load that vehicle's data and current step (1 to 4).
 * 4. We draw a progress bar with custom colors (gold for active, slate for pending).
 */

import { useState } from "react";
import { Search, Wrench, Shield, CheckCircle2, Navigation, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

// 1. Let's create our demo database of vehicles currently in the shop!
interface VehicleData {
  ownerName: string;
  vehicle: string;
  ticketCode: string;
  currentStep: number; // 1 = Diagnostics, 2 = Tuning/Repair, 3 = Ceramic Detailing, 4 = Ready
  estimatedCompletion: string;
  notes: string;
}

const VEHICLE_DATABASE: Record<string, VehicleData> = {
  "ELITE-911": {
    ownerName: "Alexander V.",
    vehicle: "2024 Porsche 911 GT3 RS (Guards Red)",
    ticketCode: "ELITE-911",
    currentStep: 3, // In Ceramic Coating & Detailing
    estimatedCompletion: "Today, 5:30 PM",
    notes: "Stage 2 ECU Calibration complete. Dynamic dyno test completed. Currently undergoing multi-stage ceramic coating curing.",
  },
  "SPEED-R8": {
    ownerName: "Marcus K.",
    vehicle: "2023 Audi R8 V10 Performance (Kemora Gray)",
    ticketCode: "SPEED-R8",
    currentStep: 2, // In Repair / Tuning
    estimatedCompletion: "Tomorrow, 2:00 PM",
    notes: "Factory oil flush complete. Currently installing custom exhaust manifold and uploading stage 1 map.",
  },
  "TRACK-M4": {
    ownerName: "Sarah J.",
    vehicle: "2024 BMW M4 Competition (Isle of Man Green)",
    ticketCode: "TRACK-M4",
    currentStep: 4, // Ready for pickup!
    estimatedCompletion: "Completed (Ready)",
    notes: "Full laser track alignment and tyre swap complete. Final road test passed. Keys placed in concierge lockbox.",
  },
};

// These are the 4 stages of our workshop progress pipeline
const PIPELINE_STAGES = [
  { step: 1, title: "Diagnostics", desc: "Inspecting fluids and computer systems", icon: Search },
  { step: 2, title: "Tuning & Service", desc: "Installing upgrades and calibrations", icon: Wrench },
  { step: 3, title: "Detailing", desc: "Applying ceramic coat & interior detail", icon: Shield },
  { step: 4, title: "Ready for Track", desc: "Quality checks and customer pickup", icon: CheckCircle2 },
];

export default function ServiceTracker() {
  // States
  const [searchCode, setSearchCode] = useState("");
  const [activeVehicle, setActiveVehicle] = useState<VehicleData | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const code = searchCode.trim().toUpperCase();

    if (!code) {
      setErrorMsg("Please enter a ticket code first.");
      setActiveVehicle(null);
      return;
    }

    // Check if code exists in our database
    if (VEHICLE_DATABASE[code]) {
      setActiveVehicle(VEHICLE_DATABASE[code]);
    } else {
      setErrorMsg("Ticket code not found. Try 'ELITE-911', 'SPEED-R8', or 'TRACK-M4'.");
      setActiveVehicle(null);
    }
  };

  return (
    <div className="w-full glass-card rounded-2xl p-6 md:p-8 border border-white/5 relative overflow-hidden">
      
      {/* Tracker Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="h-10 w-10 rounded-lg bg-accent-red/10 flex items-center justify-center border border-accent-red/20">
          <Navigation className="h-5 w-5 text-accent-red animate-pulse" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">
            Elite Service Tracker
          </h3>
          <p className="text-xs text-slate-400">Track your supercar's garage progress in real-time</p>
        </div>
      </div>

      {/* SEARCH FORM */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Enter Ticket Code (e.g., ELITE-911)..."
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="w-full pl-4 pr-10 py-3 bg-luxury-grey/60 border border-white/10 rounded-lg text-white font-mono text-sm tracking-widest placeholder-slate-500 focus:outline-none focus:border-accent-red/50 uppercase"
            />
          </div>
          <button
            type="submit"
            className="btn-gold bg-gradient-to-r from-rose-600 to-rose-800 text-white font-display text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-lg flex items-center justify-center space-x-2 transition-transform shadow-[0_0_15px_rgba(225,29,72,0.3)] hover:shadow-[0_0_20px_rgba(225,29,72,0.5)] border-0"
          >
            <span>Track Progress</span>
          </button>
        </div>
        
        {/* Error message */}
        {errorMsg && (
          <div className="mt-3 text-xs text-rose-400 flex items-center space-x-1.5 bg-rose-950/20 border border-rose-500/10 p-2.5 rounded">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </form>

      {/* TRACKING PIPELINE (only shown if a car is found) */}
      {activeVehicle ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Car Info Bar */}
          <div className="p-4 bg-white/5 border border-white/5 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">Active Repair Ticket</span>
              <h4 className="text-sm font-bold text-white mt-0.5">{activeVehicle.vehicle}</h4>
              <p className="text-xs text-slate-400">Owner: {activeVehicle.ownerName}</p>
            </div>
            <div className="text-left sm:text-right bg-black/40 px-3.5 py-2 rounded border border-white/5">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block">Est. Delivery</span>
              <span className="text-xs font-display font-bold text-accent-gold">{activeVehicle.estimatedCompletion}</span>
            </div>
          </div>

          {/* Stepper Timeline Visualizer */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative pt-2">
            {PIPELINE_STAGES.map((stage) => {
              const StepIcon = stage.icon;
              const isCompleted = activeVehicle.currentStep >= stage.step;
              const isActive = activeVehicle.currentStep === stage.step;

              return (
                <div key={stage.step} className="relative flex flex-row md:flex-col items-start gap-4 md:gap-3 bg-luxury-grey/30 border border-white/5 p-4 rounded-lg">
                  {/* Decorative connecting line (only on desktop md screens and above) */}
                  {stage.step < 4 && (
                    <div className="hidden md:block absolute top-7 left-[80%] right-[-40%] h-0.5 z-0 bg-slate-800">
                      {/* Animated sliding line for progress */}
                      {activeVehicle.currentStep > stage.step && (
                        <div className="h-full bg-accent-gold w-full" />
                      )}
                    </div>
                  )}

                  {/* Icon Circle */}
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center z-10 shrink-0 border transition-colors ${
                      isCompleted
                        ? "bg-accent-gold border-accent-gold text-luxury-black shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                        : "bg-luxury-black border-slate-700 text-slate-500"
                    } ${isActive ? "animate-pulse border-white" : ""}`}
                  >
                    <StepIcon className="h-4 w-4 stroke-[2.5]" />
                  </div>

                  {/* Label */}
                  <div className="flex-grow">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-xs font-mono font-bold text-slate-500">0{stage.step}</span>
                      <h5 className={`text-xs font-bold uppercase tracking-wider ${isCompleted ? "text-white" : "text-slate-500"}`}>
                        {stage.title}
                      </h5>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{stage.desc}</p>
                    
                    {/* Status Badge */}
                    {isActive && (
                      <span className="inline-block mt-2 text-[9px] uppercase font-bold tracking-wider text-accent-gold bg-accent-gold/10 px-2 py-0.5 rounded border border-accent-gold/20">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Garage notes */}
          <div className="p-3.5 bg-luxury-grey/20 border-l-2 border-accent-gold rounded text-xs text-slate-400 leading-relaxed font-sans">
            <strong className="text-white">Workshop Tech Notes:</strong> {activeVehicle.notes}
          </div>

        </motion.div>
      ) : (
        <div className="text-center py-8 border border-dashed border-white/5 rounded-xl bg-luxury-grey/10">
          <p className="text-xs text-slate-500 font-sans">
            Ready to track? Enter ticket code <strong className="text-slate-400 font-mono tracking-widest">ELITE-911</strong> or <strong className="text-slate-400 font-mono tracking-widest">SPEED-R8</strong> above.
          </p>
        </div>
      )}

    </div>
  );
}
