"use client";
import { useState, useRef, useEffect } from "react";
import ImageTrack from "./ImageTrack";
import BannerTrain from "./BannerTrain";
import Navbar from "./Navbar";
import { slides } from "@/content/hero";


export default function HeroSync() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [enableContinuousEffects] = useState(false); // Disabled by default for better compatibility
  const [enableInteractiveEffects] = useState(true);

  // Debug: Log initial state
  useEffect(() => {
    console.log('HeroSync mounted with activeIndex:', activeIndex);
    console.log('Current slide:', slides[activeIndex]?.title);
  }, [activeIndex]);
  // Handle slide changes
  const handleActiveChange = (newIndex: number) => {
    setActiveIndex(newIndex);
  };

  // keyboard: left/right with circular navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        const newIndex = (activeIndex + 1) % slides.length; // Circular navigation
        handleActiveChange(newIndex);
      }
      if (e.key === "ArrowLeft") {
        const newIndex = (activeIndex - 1 + slides.length) % slides.length; // Circular navigation
        handleActiveChange(newIndex);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <main className="relative w-screen h-screen overflow-hidden text-white bg-black/20">
      {/* New responsive navbar */}
      <Navbar />
      
      <ImageTrack activeIndex={activeIndex} slides={slides} />
      <BannerTrain
        ref={scrollerRef}
        activeIndex={activeIndex}
        onActiveChange={handleActiveChange}
        slides={slides}
        enableContinuousEffects={enableContinuousEffects}
        enableInteractiveEffects={enableInteractiveEffects}
      />
      {/* AnimationControls hidden - remove comment to show controls */}
      {/* <AnimationControls
        entryAnimation={entryAnimation}
        exitAnimation={exitAnimation}
        enableContinuousEffects={enableContinuousEffects}
        enableInteractiveEffects={enableInteractiveEffects}
        onEntryAnimationChange={setEntryAnimation}
        onExitAnimationChange={setExitAnimation}
        onContinuousEffectsToggle={setEnableContinuousEffects}
        onInteractiveEffectsToggle={setEnableInteractiveEffects}
      /> */}
      
    </main>
  );
}
