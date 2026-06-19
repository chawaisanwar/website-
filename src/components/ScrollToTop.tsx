"use client"; // This tells Next.js that this file runs on the user's browser, not on the server!

/**
 * WELCOME TO THE SCROLL TO TOP ROCKET (ScrollToTop.tsx)!
 * 
 * What is this file?
 * Have you ever scrolled all the way down a long web page and felt too lazy to scroll all the way back up?
 * This component creates a magical floating button in the corner. When you scroll down, it fades in.
 * When you click it, it zooms you back to the very top of the page!
 * 
 * How does it work?
 * 1. We use React's `useState` to remember if the button should be visible (yes or no).
 * 2. We use `useEffect` to listen to the browser's scroll wheel. If scroll is more than 400 pixels, we set visible to true!
 * 3. We use Framer Motion (animations) to make the button slide and fade in beautifully.
 */

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react"; // Import an arrow icon
import { motion, AnimatePresence } from "framer-motion"; // Import animations

export default function ScrollToTop() {
  // 1. This variable holds the "visible" state. By default, it's false (hidden).
  const [isVisible, setIsVisible] = useState(false);

  // 2. We listen to the page scrolling.
  useEffect(() => {
    // This function checks how far the user has scrolled down
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);  // Show button if scrolled more than 400px
      } else {
        setIsVisible(false); // Hide button if near the top
      }
    };

    // We tell the browser: "Every time the user scrolls, run toggleVisibility!"
    window.addEventListener("scroll", toggleVisibility);

    // This is clean-up. When this component is closed, we stop listening.
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // 3. This function scrolls the window back to coordinates (0, 0) smoothly!
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // "smooth" makes it glide nicely instead of snapping instantly
    });
  };

  return (
    // AnimatePresence helps Framer Motion animate items that are appearing and disappearing
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          // Here we define the starting position, ending position, and exit position
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ 
            scale: 1.1, 
            borderColor: "rgba(212, 175, 55, 0.8)", 
            boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)" 
          }}
          whileTap={{ scale: 0.9 }}
          // Styling: makes it look like a round glass circle at the bottom right corner
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/70 text-accent-gold backdrop-blur-md cursor-pointer transition-colors shadow-2xl"
          aria-label="Scroll to top of page"
        >
          {/* ArrowUp is a Lucide icon pointing straight up */}
          <ArrowUp className="h-6 w-6 stroke-[2.5]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
