"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";

interface EmergingSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /**
   * Starting scale when section enters from bottom of viewport.
   * Default: 0.93 for a refined, subtle editorial breath.
   */
  startScale?: number;
  /**
   * Starting vertical offset in pixels. Default: 32px.
   */
  startY?: number;
}

export function EmergingSection({
  children,
  className = "",
  id,
  startScale = 0.93,
  startY = 32,
}: EmergingSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Track scroll progress as the section enters the bottom of the viewport
  // and reaches comfortable viewing height (start reaches 35% from top)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 35%"],
  });

  const rawScale = useTransform(scrollYProgress, [0, 1], [startScale, 1]);
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [startY, 0]);

  // Spring physics for organic luxury deceleration
  const scale = useSpring(rawScale, {
    stiffness: 130,
    damping: 26,
    mass: 0.5,
  });

  const opacity = useSpring(rawOpacity, {
    stiffness: 130,
    damping: 26,
    mass: 0.5,
  });

  const y = useSpring(rawY, {
    stiffness: 130,
    damping: 26,
    mass: 0.5,
  });

  if (shouldReduceMotion) {
    return (
      <div id={id} className={`w-full ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div id={id} ref={containerRef} className={`w-full ${className}`}>
      <motion.div
        style={{
          scale,
          opacity,
          y,
          transformOrigin: "center top",
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
