"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Slide } from "@/content/hero";

export default function ImageTrack({
  activeIndex,
  slides,
}: {
  activeIndex: number;
  slides: Slide[];
}) {
  return (
    // keep images fixed in viewport
    <div className="fixed top-0 left-0 h-dvh w-full overflow-hidden pointer-events-none z-[-1] transform-gpu will-change-transform">
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <motion.div
            key={s.image}
            className="absolute inset-0"
            initial={{ 
              opacity: i === 0 ? 1 : 0, 
              scale: i === 0 ? 1 : 1.1 
            }}
            animate={{ 
              opacity: i === activeIndex ? 1 : 0,
              scale: i === activeIndex ? 1 : 1.1
            }}
            transition={{ 
              duration: typeof window !== 'undefined' && window.innerWidth <= 768 ? 0.5 : 0.8, // Faster on mobile
              ease: typeof window !== 'undefined' && window.innerWidth <= 768 ? [0.25, 0.1, 0.25, 1] : [0.25, 0.46, 0.45, 0.94], // Faster easing on mobile
              delay: 0 // Start immediately, no delay
            }}
            aria-hidden={i !== activeIndex}
          >
            <Image
              src={s.image}
              alt={s.alt}
              fill
              priority={i === activeIndex || i === activeIndex + 1}
              sizes="100vw"
              className="object-cover brightness-110 contrast-110 saturate-125"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
