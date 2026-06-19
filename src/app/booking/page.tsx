"use client"; // This is a wizard form. Users select options, type keys, and click next!

/**
 * WELCOME TO THE BOOKING CLINIC (page.tsx inside src/app/booking)!
 * 
 * What is this file?
 * This page is a step-by-step reservation wizard. It is like ordering a custom sports car!
 * Instead of asking for everything at once, we break it into 4 small steps:
 * 1. Choose Service, 2. Pick Date & Time, 3. Enter Car Details, 4. Write Contact Details.
 * 
 * How does it work?
 * 1. We keep a single object `formData` in React state holding all values.
 * 2. We keep a `step` state (1 to 4) indicating the current screen.
 * 3. We check for query parameters (e.g. `?service=tuning`) to auto-fill the selected service.
 * 4. When the user clicks "Next", we validate the inputs using `validateBookingForm`.
 *    If there are errors, we block them and show warning labels.
 * 5. On the final click, we print a beautiful receipt with a custom tracking code!
 */

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation"; // Reads variables from the URL
import { validateBookingForm, BookingErrors } from "@/lib/validation";
import { Check, Calendar, Car, Shield, User, ArrowRight, ArrowLeft, Printer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Helper component to enable searchParams inside Suspense (required by Next.js 15 App Router)
function BookingFormContent() {
  const searchParams = useSearchParams();
  
  // 1. Current wizard step (1 = Service, 2 = Schedule, 3 = Vehicle, 4 = Contact, 5 = Success!)
  const [step, setStep] = useState(1);
  
  // 2. Main Form state
  const [formData, setFormData] = useState({
    service: "",
    date: "",
    time: "",
    vehicleMake: "",
    vehicleModel: "",
    vehicleYear: "",
    licensePlate: "",
    clientName: "",
    clientEmail: "",
    clientPhone: "",
  });

  // 3. Error dictionary state
  const [errors, setErrors] = useState<BookingErrors>({});
  
  // 4. Generated Ticket Code state (for success screen)
  const [ticketCode, setTicketCode] = useState("");

  // Check URL query parameters on mount to auto-select a service if redirected from Services page
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (serviceParam) {
      // If multiple service ids are passed (comma-separated), pick the first one
      const primaryService = serviceParam.split(",")[0];
      setFormData((prev) => ({ ...prev, service: primaryService }));
    }
  }, [searchParams]);

  // Handler to update form fields
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear the error for this field if the user starts typing/correcting it!
    if (errors[field as keyof BookingErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Validates current step fields before going forward
  const validateStep = (currentStep: number): boolean => {
    const allErrors = validateBookingForm(formData);
    const stepErrors: BookingErrors = {};

    if (currentStep === 1) {
      if (allErrors.service) stepErrors.service = allErrors.service;
    } else if (currentStep === 2) {
      if (allErrors.date) stepErrors.date = allErrors.date;
      if (allErrors.time) stepErrors.time = allErrors.time;
    } else if (currentStep === 3) {
      if (allErrors.vehicleMake) stepErrors.vehicleMake = allErrors.vehicleMake;
      if (allErrors.vehicleModel) stepErrors.vehicleModel = allErrors.vehicleModel;
      if (allErrors.vehicleYear) stepErrors.vehicleYear = allErrors.vehicleYear;
      if (allErrors.licensePlate) stepErrors.licensePlate = allErrors.licensePlate;
    } else if (currentStep === 4) {
      if (allErrors.clientName) stepErrors.clientName = allErrors.clientName;
      if (allErrors.clientEmail) stepErrors.clientEmail = allErrors.clientEmail;
      if (allErrors.clientPhone) stepErrors.clientPhone = allErrors.clientPhone;
    }

    setErrors(stepErrors);
    // Returns true if there are no errors for this step
    return Object.keys(stepErrors).length === 0;
  };

  // Navigates forward
  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  // Navigates backward
  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  // Triggers final booking submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(4)) {
      // Generate a random tracking code like ELITE-4829 which they can track!
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const generatedCode = `ELITE-${randomId}`;
      setTicketCode(generatedCode);
      setStep(5); // Go to success screen!
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-luxury-charcoal/40 rounded-2xl border border-white/5 overflow-hidden shadow-2xl relative p-6 md:p-8 font-sans">
      
      {/* progress banner at the top (stages index indicator) */}
      {step <= 4 && (
        <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
          {[
            { s: 1, label: "Service", icon: Shield },
            { s: 2, label: "Schedule", icon: Calendar },
            { s: 3, label: "Vehicle", icon: Car },
            { s: 4, label: "Contact", icon: User },
          ].map((item) => {
            const isActive = step === item.s;
            const isCompleted = step > item.s;
            const ItemIcon = item.icon;

            return (
              <div key={item.s} className="flex items-center space-x-2">
                <div
                  className={`h-7 w-7 rounded-full flex items-center justify-center text-xs border ${
                    isCompleted
                      ? "bg-accent-gold border-accent-gold text-luxury-black font-bold"
                      : isActive
                      ? "border-accent-gold text-accent-gold"
                      : "border-slate-800 text-slate-500 bg-transparent"
                  }`}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : item.s}
                </div>
                <span className={`text-[10px] uppercase font-bold tracking-widest hidden sm:inline ${
                  isActive || isCompleted ? "text-white" : "text-slate-500"
                }`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* FORM PAGES */}
      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          
          {/* STEP 1: SERVICE SELECTION */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Select Workshop Service</h2>
                <p className="text-xs text-slate-400">Choose the capability you wish to schedule.</p>
              </div>

              <div className="space-y-2">
                {[
                  { id: "oil", label: "Synthetic Oil Flush & Health Diagnostic Checkup ($180)" },
                  { id: "tires", label: "Laser Track Alignment & Balance Service ($250)" },
                  { id: "tuning", label: "Stage 1 & 2 Custom ECU/TCU Calibration ($950)" },
                  { id: "ceramic", label: "PPF Wrapping & Multi-Stage Ceramic Coating ($1,200)" },
                  { id: "wash", label: "Concierge Detailing & Hand Wash Package ($220)" },
                  { id: "repairs", label: "Custom Mechanical Repair & Engine Rebuild (Custom Quote)" },
                ].map((serv) => (
                  <label
                    key={serv.id}
                    className={`flex items-start p-4 rounded-xl border cursor-pointer transition-colors ${
                      formData.service === serv.id
                        ? "bg-accent-gold/5 border-accent-gold text-white"
                        : "bg-white/5 border-white/5 text-slate-300 hover:border-white/10"
                    }`}
                  >
                    <input
                      type="radio"
                      name="service"
                      checked={formData.service === serv.id}
                      onChange={() => handleInputChange("service", serv.id)}
                      className="mt-1 mr-3 h-4 w-4 accent-accent-gold shrink-0"
                    />
                    <span className="text-xs sm:text-sm font-semibold">{serv.label}</span>
                  </label>
                ))}
              </div>

              {errors.service && (
                <p className="text-xs text-rose-400 font-sans">{errors.service}</p>
              )}
            </motion.div>
          )}

          {/* STEP 2: SCHEDULE DATE AND TIME */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5"
            >
              <div>
                <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Schedule Appointment</h2>
                <p className="text-xs text-slate-400">Choose a calendar date and time. Closed Sundays.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date Input */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="w-full px-4 py-3 bg-luxury-grey/60 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.date && (
                    <p className="text-xs text-rose-400 font-sans">{errors.date}</p>
                  )}
                </div>

                {/* Time Input */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">
                    Arrival Time
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleInputChange("time", e.target.value)}
                    className="w-full px-4 py-3 bg-luxury-grey/60 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.time && (
                    <p className="text-xs text-rose-400 font-sans">{errors.time}</p>
                  )}
                </div>
              </div>

              <div className="p-3 bg-white/5 border border-white/5 rounded text-xs text-slate-400 font-sans leading-relaxed">
                📢 <strong>Note:</strong> Vehicles must be dropped off by the scheduled hour. Concierge valet flatbed shuttle pickup can be scheduled in Step 4.
              </div>
            </motion.div>
          )}

          {/* STEP 3: VEHICLE DATA */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Vehicle Specifications</h2>
                <p className="text-xs text-slate-400">Enter your vehicle details for tooling calibrations.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Make (Manufacturer)</label>
                  <input
                    type="text"
                    placeholder="e.g. Porsche, Audi"
                    value={formData.vehicleMake}
                    onChange={(e) => handleInputChange("vehicleMake", e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.vehicleMake && <p className="text-[10px] text-rose-400 font-sans">{errors.vehicleMake}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Model Name</label>
                  <input
                    type="text"
                    placeholder="e.g. 911 GT3, R8"
                    value={formData.vehicleModel}
                    onChange={(e) => handleInputChange("vehicleModel", e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.vehicleModel && <p className="text-[10px] text-rose-400 font-sans">{errors.vehicleModel}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Model Year</label>
                  <input
                    type="text"
                    placeholder="e.g. 2024"
                    value={formData.vehicleYear}
                    onChange={(e) => handleInputChange("vehicleYear", e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.vehicleYear && <p className="text-[10px] text-rose-400 font-sans">{errors.vehicleYear}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">License Plate / VIN</label>
                  <input
                    type="text"
                    placeholder="e.g. SPEED-911"
                    value={formData.licensePlate}
                    onChange={(e) => handleInputChange("licensePlate", e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.licensePlate && <p className="text-[10px] text-rose-400 font-sans">{errors.licensePlate}</p>}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: CONTACT & DISPATCH */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h2 className="text-xl font-display font-bold text-white uppercase tracking-wider">Contact & Dispatch</h2>
                <p className="text-xs text-slate-400">Enter personal credentials for repair registration ledger.</p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name..."
                    value={formData.clientName}
                    onChange={(e) => handleInputChange("clientName", e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                  />
                  {errors.clientName && <p className="text-[10px] text-rose-400 font-sans">{errors.clientName}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Email Address</label>
                    <input
                      type="text"
                      placeholder="e.g. owner@gmail.com"
                      value={formData.clientEmail}
                      onChange={(e) => handleInputChange("clientEmail", e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                    />
                    {errors.clientEmail && <p className="text-[10px] text-rose-400 font-sans">{errors.clientEmail}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Phone Number</label>
                    <input
                      type="text"
                      placeholder="e.g. (555) 019-9110"
                      value={formData.clientPhone}
                      onChange={(e) => handleInputChange("clientPhone", e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-luxury-grey/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-gold/45"
                    />
                    {errors.clientPhone && <p className="text-[10px] text-rose-400 font-sans">{errors.clientPhone}</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 5: SUCCESS TICKET RECEIPT */}
          {step === 5 && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 pt-4 font-sans"
            >
              <div className="h-14 w-14 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <Check className="h-7 w-7 stroke-[3]" />
              </div>

              <div>
                <h2 className="text-2xl font-display font-black text-white uppercase tracking-wider">Booking Confirmed</h2>
                <p className="text-xs text-slate-400 mt-1">Your luxury service slot has been secured.</p>
              </div>

              {/* Printable Ticket Receipt representation */}
              <div className="bg-black/50 border border-white/15 p-5 rounded-xl text-left font-mono relative overflow-hidden">
                {/* Decorative diagonal line stripes */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-gold via-rose-500 to-accent-gold" />
                
                <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-3">
                  <div>
                    <span className="text-[9px] uppercase text-slate-500 font-bold block">TICKET ID</span>
                    <span className="text-sm font-bold text-accent-gold select-all">{ticketCode}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase text-slate-500 font-bold block">STATUS</span>
                    <span className="text-xs font-bold text-emerald-400">REGISTERED</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <p><span className="text-slate-500">CLIENT:</span> {formData.clientName}</p>
                  <p><span className="text-slate-500">VEHICLE:</span> {formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}</p>
                  <p><span className="text-slate-500">PLATE:</span> {formData.licensePlate.toUpperCase()}</p>
                  <p><span className="text-slate-500">SERVICE:</span> {formData.service.toUpperCase()}</p>
                  <p><span className="text-slate-500">SCHEDULE:</span> {formData.date} @ {formData.time}</p>
                </div>

                <div className="border-t border-white/10 pt-3 mt-4 text-center">
                  <p className="text-[9px] text-slate-400">
                    💡 Copy the Ticket ID <strong className="text-white">{ticketCode}</strong> to track this vehicle live in our tracker on the home page!
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-silver-outline flex-1 py-3 rounded-lg flex items-center justify-center space-x-2 font-display text-xs uppercase tracking-widest font-bold"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print Ticket</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    // Reset and take back to start
                    setStep(1);
                    setFormData({
                      service: "",
                      date: "",
                      time: "",
                      vehicleMake: "",
                      vehicleModel: "",
                      vehicleYear: "",
                      licensePlate: "",
                      clientName: "",
                      clientEmail: "",
                      clientPhone: "",
                    });
                  }}
                  className="btn-gold flex-1 py-3 rounded-lg font-display text-xs uppercase tracking-widest font-bold text-luxury-black"
                >
                  Book Another
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

        {/* CONTROLS BAR (Only visible during forms 1 to 4) */}
        {step <= 4 && (
          <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-8">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`flex items-center space-x-1 text-xs uppercase tracking-widest font-bold font-display ${
                step === 1 ? "text-slate-600 cursor-not-allowed" : "text-slate-400 hover:text-white"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-gold px-6 py-2.5 rounded-lg flex items-center space-x-1 text-xs uppercase tracking-widest font-bold"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="btn-gold bg-gradient-to-r from-emerald-600 to-emerald-800 text-white border-0 px-6 py-2.5 rounded-lg text-xs uppercase tracking-widest font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              >
                Confirm Booking
              </button>
            )}
          </div>
        )}

      </form>
    </div>
  );
}

// Wrapper component to satisfy Suspense bounds requirement of useSearchParams
export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center py-20">
        <div className="h-8 w-8 rounded-full border-2 border-accent-gold border-t-transparent animate-spin mb-4" />
        <span className="text-xs uppercase font-bold tracking-widest text-slate-400">Loading Reservation Engine...</span>
      </div>
    }>
      <BookingFormContent />
    </Suspense>
  );
}
