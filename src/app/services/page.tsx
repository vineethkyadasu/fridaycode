"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Image from "next/image";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ServicesPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const bulletRefs = useRef<(HTMLDivElement | null)[][]>([[], [], [], []]);

  useEffect(() => {
    // Hero animations
    if (heroTitleRef.current) {
      gsap.fromTo(
        heroTitleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.3, ease: "power3.out" }
      );
    }

    if (heroSubtitleRef.current) {
      gsap.fromTo(
        heroSubtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, delay: 0.6, ease: "power3.out" }
      );
    }

    // Service sections animations
    sectionRefs.current.forEach((section, sectionIndex) => {
      if (section) {
        ScrollTrigger.create({
          trigger: section,
          start: "top 85%",
          onEnter: () => {
            // Animate section title
            const title = titleRefs.current[sectionIndex];
            if (title) {
              gsap.fromTo(
                title,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
              );
            }

            // Animate bullets with stagger
            const bullets = bulletRefs.current[sectionIndex];
            bullets.forEach((bullet, bulletIndex) => {
              if (bullet) {
                gsap.fromTo(
                  bullet,
                  { opacity: 0, y: 30 },
                  { 
                    opacity: 1, 
                    y: 0, 
                    duration: 0.6, 
                    delay: 0.2 + bulletIndex * 0.1,
                    ease: "power2.out" 
                  }
                );
              }
            });
          },
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const serviceCategories = [
    {
      title: "Brand Strategy",
      services: [
        "Brand Strategy",
        "Integrated campaign planning",
        "Consumer & cultural insights"
      ]
    },
    {
      title: "Creative & Digital Solutions",
      services: [
        "Campaign ideation & storytelling",
        "Video & photo production",
        "Design & copywriting",
        "Social media management",
        "Influencer & celebrity engagement"
      ]
    },
    {
      title: "Media & Distribution",
      services: [
        "Media planning & buying",
        "Partnerships & sponsorships"
      ]
    },
    {
      title: "Experiential & Engagement",
      services: [
        "Events & activations",
        "On-ground promotions",
        "Interactive brand experiences"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="/services.jpg"
            alt="Our Services"
            layout="fill"
            objectFit="cover"
            quality={100}
          />
          <div className="absolute inset-0 bg-white/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 
            ref={heroTitleRef}
            className="text-[clamp(3rem,8vw,7rem)] font-light leading-[0.9] tracking-[-0.02em] mb-8 text-gray-900"
          >
            Our Services
          </h1>
          <p 
            ref={heroSubtitleRef}
            className="text-xl lg:text-2xl text-gray-600 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Crafting strategy, creativity, media & experiences that move brands forward.
          </p>
        </div>
      </section>

      {/* Services Sections */}
      <div className="relative">
        {serviceCategories.map((category, categoryIndex) => (
          <section
            key={category.title}
            ref={(el) => { sectionRefs.current[categoryIndex] = el; }}
            className={`py-24 lg:py-32 px-6 lg:px-12 ${
              categoryIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'
            }`}
          >
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                {/* Service Title */}
                <div className="lg:sticky lg:top-32">
                  <h2 
                    ref={(el) => { titleRefs.current[categoryIndex] = el; }}
                    className="text-[clamp(2.5rem,6vw,5rem)] font-light leading-[0.9] tracking-[-0.02em] text-gray-900"
                  >
                    {category.title}
                  </h2>
                </div>

                {/* Service List */}
                <div className="space-y-8">
                  {category.services.map((service, serviceIndex) => (
                    <div
                      key={service}
                      ref={(el) => { bulletRefs.current[categoryIndex][serviceIndex] = el; }}
                      className="group border-b border-gray-200 pb-6 last:border-b-0"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl lg:text-2xl font-light text-gray-900 group-hover:text-gray-600 transition-colors duration-300">
                          {service}
                        </h3>
                        <div className="w-6 h-px bg-gray-300 group-hover:w-12 group-hover:bg-gray-900 transition-all duration-300" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Call to Action */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Ready to elevate your brand?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            Let&apos;s discuss how our comprehensive services can help transform your brand and amplify your campaigns.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/about"
              className="group relative px-8 py-4 bg-white text-gray-900 font-medium transition-all duration-300 hover:bg-gray-100"
            >
              Learn About Us
            </a>
            <button className="group px-8 py-4 border border-white text-white font-medium hover:bg-white hover:text-gray-900 transition-all duration-300">
              Start a Project
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
