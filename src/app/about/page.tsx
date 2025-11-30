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

export default function AboutPage() {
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


  const heroTitle = `We&apos;re <span class="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">9 years young</span> — powered by Gen-Alpha with Millennial & Gen-Z minds.`;

  const foundingContent = [
    `<strong class="text-white">The Friday Code</strong> was founded in <span class="text-blue-400 font-semibold">July 2016</span>, with a mission to aid growth of traditional and new age brands, build platforms, and transform organizations for the digital age.`,
    `Today, we work closely with India's top advertisers breaking down the silos in marketing. We help our clientele achieve a unified view of their campaign, across various marketing channels and devices.`,
    `Through various content solutions, we help brands to amplify their campaigns and create meaningful connections with their audiences.`
  ];

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection
        title={heroTitle}
        backgroundImage="/aboutus.jpg"
        titleClassName="text-white"
      />

      {/* Founding & Mission Statement */}
      <TextImageBlock
        title="Our Story"
        content={foundingContent}
        imageSrc="/projects-img-1.jpg"
        imageAlt="The Friday Code Team"
        imageOnLeft={true}
        titleGradient="from-blue-400 to-purple-500"
      />


      {/* Call to Action */}
      <section
        ref={ctaRef}
        className="py-24 px-6 lg:px-12"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Ready to{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Partner
            </span>{" "}
            with Us?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's create something extraordinary together. Discover how we can help transform your brand for the digital age.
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
            <button className="group px-8 py-4 border-2 border-white/20 rounded-full font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all duration-300 relative overflow-hidden">
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
