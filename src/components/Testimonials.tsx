"use client"; // This component runs on the browser because it has buttons to slide testimonies left and right!

/**
 * WELCOME TO THE TESTIMONIAL SLIDER (Testimonials.tsx)!
 * 
 * What is this file?
 * When people want to spend money on their expensive supercars, they want proof that other supercar owners
 * trust us! This component creates a luxurious, interactive review slider. Visitors can click arrows
 * to scroll through stories from real Ferrari, Porsche, and Aston Martin owners.
 * 
 * How does it work?
 * 1. We store reviews in a list (array).
 * 2. We use React's `useState` to remember which review is currently visible on the screen (`activeIdx`).
 * 3. Clicking "Next" or "Prev" updates the active index.
 *    If we reach the end of the list and click "Next", we loop back to index 0!
 * 4. We use Framer Motion to make the reviews slide in and fade out smoothly.
 */

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const REVIEWS = [
  {
    name: "Viktor Vasilev",
    vehicle: "Ferrari 488 GTB Owner",
    rating: 5,
    text: "The Stage 2 ECU Calibration and exhaust upgrade they performed on my 488 was masterfully done. The throttle response is laser-sharp and the power delivery is linear and intense. This is the only shop I trust.",
    tag: "Performance Tuning",
  },
  {
    name: "Charlotte Vance",
    vehicle: "Porsche 911 GT3 RS Owner",
    rating: 5,
    text: " Flawless PPF wrap and multi-stage ceramic coating. They protected every carbon fiber panel. The paint looks deeper and glossier than when it left the showroom in Stuttgart. Service is absolute class.",
    tag: "Paint Protection",
  },
  {
    name: "Dr. Ryan Reynolds",
    vehicle: "McLaren 720S Owner",
    rating: 5,
    text: "Their elite diagnostic scanner found a wiring fault in my hydraulic suspension in 15 minutes that other dealerships spent weeks trying to locate. Outstanding knowledge and absolute transparency.",
    tag: "Elite Diagnostics",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Moves to the previous review, and wraps around to the end of the array if we are at 0!
  const prevReview = () => {
    setActiveIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  // Moves to the next review, and wraps around to 0 if we are at the end!
  const nextReview = () => {
    setActiveIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const activeReview = REVIEWS[activeIndex];

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 py-8">
      {/* Massive decorative quotation marks in the background */}
      <Quote className="absolute top-0 left-4 h-24 w-24 text-white/[0.02] stroke-[1] -translate-y-8 select-none pointer-events-none" />

      {/* Slide Animation Container */}
      <div className="relative h-[250px] sm:h-[200px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="w-full text-center space-y-4"
          >
            {/* Category tag */}
            <span className="inline-block px-3 py-1 rounded bg-accent-gold/10 border border-accent-gold/20 text-[10px] uppercase font-bold text-accent-gold tracking-widest">
              {activeReview.tag}
            </span>

            {/* Stars rating */}
            <div className="flex justify-center space-x-1">
              {[...Array(activeReview.rating)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-accent-gold text-accent-gold" />
              ))}
            </div>

            {/* Review content text */}
            <p className="text-base sm:text-lg italic text-slate-200 leading-relaxed font-sans max-w-2xl mx-auto">
              "{activeReview.text}"
            </p>

            {/* Reviewer identity details */}
            <div>
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {activeReview.name}
              </h4>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                {activeReview.vehicle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigation Buttons */}
      <div className="flex justify-center items-center space-x-6 mt-8">
        
        {/* Left Arrow Button */}
        <button
          onClick={prevReview}
          className="h-10 w-10 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-accent-gold transition-colors cursor-pointer"
          aria-label="Previous review"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Bullet/Dot Indicators */}
        <div className="flex space-x-2">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "w-6 bg-accent-gold" : "w-2 bg-slate-700 hover:bg-slate-500"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={nextReview}
          className="h-10 w-10 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-accent-gold transition-colors cursor-pointer"
          aria-label="Next review"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

      </div>
    </div>
  );
}
