"use client"; // This runs on the browser because users click checkboxes and see the price change!

/**
 * WELCOME TO THE BILL CALCULATOR (CostEstimator.tsx)!
 * 
 * What is this file?
 * This is an interactive calculator. Visitors can select their vehicle class (like a Porsche or a Ferrari)
 * and check options of what they want repaired or customized (like ECU tuning or ceramic coating).
 * It immediately calculates and shows them the total estimated bill!
 * 
 * How does it work?
 * 1. We list the available services with their base costs.
 * 2. We list vehicle classes with multipliers. Why? Because working on a Ferrari engine
 *    requires special tools, so it costs 1.5 times more than a sports car!
 * 3. We use React state to remember which car is selected and which checkboxes are ticked.
 * 4. We calculate: Total = (Sum of Ticked Services) * (Car Multiplier).
 * 5. We use Framer Motion to make the price label grow and glow whenever the total changes!
 */

import { useState } from "react";
import Link from "next/link";
import { Check, Info, Calculator, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// 1. Define our vehicle multipliers!
const VEHICLE_CLASSES = [
  { id: "sport", name: "Sports Car (e.g. BMW M4, Ford Mustang)", multiplier: 1.0, desc: "Standard high-performance vehicles." },
  { id: "luxury", name: "Exotic Sedan (e.g. Porsche Panamera, Mercedes S-Class)", multiplier: 1.2, desc: "Premium comfort vehicles with advanced tech." },
  { id: "super", name: "Supercar / Hypercar (e.g. Ferrari F8, Porsche 911 GT3)", multiplier: 1.5, desc: "Precision exotics requiring specialty tooling and diagnostics." },
];

// 2. Define our services and their base prices in dollars!
const SERVICES = [
  { id: "oil", name: "Synthetic Oil & Filter Service", basePrice: 180, category: "Maintenance" },
  { id: "diagnostics", name: "Elite Full-System Diagnostics", basePrice: 150, category: "Repairs" },
  { id: "tuning", name: "Stage 1 ECU Calibration (Tuning)", basePrice: 950, category: "Modifications" },
  { id: "ceramic", name: "PPF & Multi-Stage Ceramic Coating", basePrice: 1200, category: "Detailing" },
  { id: "tires", name: "Laser Track Alignment & Balance", basePrice: 250, category: "Tyre Services" },
  { id: "interior", name: "Leather Treatment & Deep Detail", basePrice: 220, category: "Interior" },
];

export default function CostEstimator() {
  // 3. States to remember selected car and service list
  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLE_CLASSES[0]);
  const [selectedServices, setSelectedServices] = useState<string[]>(["oil", "diagnostics"]); // Checked by default!

  // Toggles the checkbox (adds if not checked, removes if already checked)
  const handleServiceToggle = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter((s) => s !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // 4. Calculate the total cost!
  const calculateTotal = () => {
    const servicesSum = SERVICES.filter((s) => selectedServices.includes(s.id))
      .reduce((sum, s) => sum + s.basePrice, 0);
    return Math.round(servicesSum * selectedVehicle.multiplier);
  };

  const totalCost = calculateTotal();

  return (
    <div className="w-full glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden border border-white/5">
      {/* Decorative red dot indicating live tool */}
      <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">Live Estimator</span>
      </div>

      <div className="flex items-center space-x-3 mb-6">
        <div className="h-10 w-10 rounded-lg bg-accent-gold/10 flex items-center justify-center border border-accent-gold/20">
          <Calculator className="h-5 w-5 text-accent-gold" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">
            Cost Estimator
          </h3>
          <p className="text-xs text-slate-400">Configure your vehicle service package</p>
        </div>
      </div>

      {/* STEP 1: SELECT VEHICLE */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          1. Select Vehicle Tier
        </label>
        <div className="grid grid-cols-1 gap-2.5">
          {VEHICLE_CLASSES.map((vc) => {
            const isSelected = selectedVehicle.id === vc.id;
            return (
              <button
                key={vc.id}
                type="button"
                onClick={() => setSelectedVehicle(vc)}
                className={`w-full text-left p-3.5 rounded-lg border text-sm transition-all duration-300 ${
                  isSelected
                    ? "bg-accent-gold/5 border-accent-gold text-white"
                    : "bg-white/5 border-white/5 text-slate-300 hover:border-white/10"
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold block">{vc.name}</span>
                    <span className="text-xs text-slate-400 mt-0.5 block">{vc.desc}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-accent-gold">
                      {vc.multiplier === 1.0 ? "Base Rate" : `x${vc.multiplier}`}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 2: CHOOSE SERVICES */}
      <div className="mb-6">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          2. Choose Service Checklist
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {SERVICES.map((service) => {
            const isChecked = selectedServices.includes(service.id);
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleServiceToggle(service.id)}
                className={`flex items-center text-left p-3 rounded-lg border transition-all ${
                  isChecked
                    ? "bg-white/5 border-white/10 text-white"
                    : "bg-transparent border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className={`h-5 w-5 rounded border flex items-center justify-center mr-3 transition-colors ${
                  isChecked ? "bg-accent-gold border-accent-gold text-luxury-black" : "border-slate-600 bg-transparent"
                }`}>
                  {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                </div>
                <div className="flex-grow">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block text-[9px] -mb-0.5">{service.category}</span>
                  <span className="text-xs font-semibold block">{service.name}</span>
                </div>
                <div className="text-right font-display text-xs font-bold text-accent-gold ml-2">
                  +${service.basePrice}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUMMARY BOX & TOTALS */}
      <div className="border-t border-white/10 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs text-slate-400 space-x-1 mb-1">
            <Info className="h-3.5 w-3.5 text-slate-400" />
            <span>Estimates exclude local tax.</span>
          </div>
          <div className="text-xs text-slate-400">
            Selected: <span className="text-white font-bold">{selectedServices.length}</span> services for a <span className="text-white font-bold">{selectedVehicle.name.split(" (")[0]}</span>.
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <span className="block text-xs uppercase tracking-widest font-bold text-slate-400">Estimated Total</span>
            
            {/* Framer Motion Animates the Price Number scaling up/down and glowing */}
            <motion.span 
              key={totalCost}
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-3xl font-display font-black text-accent-gold text-metallic tracking-wider block"
            >
              ${totalCost.toLocaleString()}
            </motion.span>
          </div>

          <Link
            href={`/booking?service=${selectedServices.join(",")}&vehicle=${selectedVehicle.id}`}
            className="btn-gold px-5 py-3 rounded-lg flex items-center justify-center space-x-2 font-display text-xs uppercase tracking-widest font-bold"
          >
            <span>Book Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
