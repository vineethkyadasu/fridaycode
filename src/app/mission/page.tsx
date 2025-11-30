"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TextImageBlock from "@/components/TextImageBlock";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MissionPage() {
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // CTA section animation
    ScrollTrigger.create({
      trigger: ctaRef.current,
      start: "top 80%",
      onEnter: () => {
        if (ctaRef.current) {
          gsap.fromTo(
            ctaRef.current.children,
            {
              opacity: 0,
              y: 50,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.2,
              ease: "power3.out",
            }
          );
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const heroTitle = `Our <span class="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Everyday Drive</span>`;

  const missionContent = [
    `<strong class="text-white">To democratize the digital ad ecosystem.</strong> Enabling everyone, regardless of the type of business, gender, state, language to create content that best suits their identity.`,
    `We believe in breaking down barriers and making digital advertising accessible to all. Our mission is to empower brands of every size and background to tell their unique stories authentically.`,
    `<span class="text-blue-400 font-semibold">To position brands as content creators.</span> We help transform traditional advertising approaches into meaningful, engaging content that resonates with audiences and builds lasting connections.`
  ];

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection
        title={heroTitle}
        subtitle="To democratize the digital ad ecosystem."
        backgroundImage="/projects-img-2.jpg"
        titleClassName="text-white"
        subtitleClassName="text-gray-200"
      />

      {/* Mission Content */}
      <TextImageBlock
        title="Our Mission"
        content={missionContent}
        imageSrc="/projects-img-3.jpg"
        imageAlt="Digital Ecosystem"
        imageOnLeft={false}
        titleGradient="from-blue-400 to-purple-500"
      />

      {/* Call to Action */}
      <section
        ref={ctaRef}
        className="py-24 px-6 lg:px-12"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Join Our{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Mission
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Ready to democratize your brand&apos;s digital presence? Let&apos;s create content that truly represents your identity.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/services"
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 overflow-hidden"
            >
              <span className="relative z-10">Explore Our Services</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </a>
            <a 
              href="/vision"
              className="group px-8 py-4 border-2 border-white/20 rounded-full font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">See Our Vision</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
