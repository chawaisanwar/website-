"use client"; // This component runs code on the browser to change numbers on screen!

/**
 * WELCOME TO THE SPEEDOMETER COUNTER (AnimatedCounter.tsx)!
 * 
 * What is this file?
 * If you just show static numbers on a webpage (like "1500 Cars Serviced"), it's a bit boring.
 * This component acts like a speedometer! When it appears on screen, it counts up rapidly
 * from 0 to the target number (like 0, 150, 480, 1500!) in a smooth animation.
 * 
 * How does it work?
 * 1. It takes a `target` number (where we stop) and a `duration` (how long the count should take in milliseconds).
 * 2. It uses `requestAnimationFrame`, a special command that tells the computer: "Hey, on the next pixel update, calculate the new number!"
 * 3. It calculates what fraction of time has passed and prints the corresponding number.
 */

import { useEffect, useState, useRef } from "react";

interface CounterProps {
  target: number;      // The number we want to count up to!
  duration?: number;   // How long the animation should take (default is 2000 milliseconds)
  suffix?: string;     // Any symbol after the number (like "+" or "%")
}

export default function AnimatedCounter({ target, duration = 2000, suffix = "" }: CounterProps) {
  // 1. This state holds the current number to show. We start at 0!
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let startTimestamp: number | null = null;

    // This is our animation loop!
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;

      // How far along are we? (0.0 to 1.0)
      const progressPercent = Math.min(progress / duration, 1);

      // We calculate the number using an easing formula to slow down at the end (makes it look premium!)
      // Easing formula: easeOutQuad = progressPercent * (2 - progressPercent)
      const easeProgress = progressPercent * (2 - progressPercent);
      const currentCount = Math.floor(easeProgress * target);

      setCount(currentCount);

      if (progress < duration) {
        // If we haven't reached the full duration, keep animating!
        window.requestAnimationFrame(step);
      } else {
        // Make sure we end up exactly at the target number
        setCount(target);
      }
    };

    // Start the animation!
    window.requestAnimationFrame(step);

    // If the component is closed, stop doing work
    return () => {
      startTimestamp = null;
    };
  }, [target, duration]);

  return (
    <span ref={elementRef} className="font-display font-black">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
