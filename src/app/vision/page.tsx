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

export default function VisionPage() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax effect for the hero image
    if (parallaxRef.current) {
      ScrollTrigger.create({
        trigger: parallaxRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (parallaxRef.current) {
            gsap.to(parallaxRef.current, {
              y: self.progress * 100,
              duration: 0.3,
              ease: "none",
            });
          }
        },
      });
    }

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

  const heroTitle = `Our <span class="bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Big Picture</span>`;

  const visionContent = [
    `<strong class="text-white">Finding power in minimalism</strong>, our vision is to support brands integrate content solutions that create a radical impact on their future in terms of marketing.`,
    `We envision a world where <span class="text-green-400 font-semibold">simplicity meets effectiveness</span>. By stripping away the unnecessary and focusing on what truly matters, we help brands communicate their essence with clarity and impact.`,
    `Our approach is rooted in the belief that the most powerful messages are often the simplest ones. We create content that cuts through the noise and connects directly with hearts and minds.`
  ];

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      <Navbar />
      
      {/* Hero Section with Parallax */}
      <div className="relative">
        <HeroSection
          title={heroTitle}
          subtitle="Being simple yet effective."
          backgroundImage="/projects-img-4.jpg"
          titleClassName="text-white"
          subtitleClassName="text-gray-200"
        />
        <div 
          ref={parallaxRef}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Vision Content */}
      <TextImageBlock
        title="Our Vision"
        content={visionContent}
        imageSrc="/projects-img-5.jpg"
        imageAlt="Minimalist Design"
        imageOnLeft={true}
        titleGradient="from-green-400 to-blue-500"
      />

      {/* Additional Vision Section */}
      <section className="py-24 px-6 lg:px-12 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h3 className="text-3xl lg:text-4xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                  Simple
                </span>{" "}
                Yet{" "}
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Effective
                </span>
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                In a world cluttered with complex solutions, we believe in the power of simplicity. 
                Our vision drives us to create content that is not just beautiful, but purposeful and impactful.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-light text-white/80 mb-4">∞</div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider">Endless Possibilities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        ref={ctaRef}
        className="py-24 px-6 lg:px-12"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Share Our{" "}
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Vision
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s work together to create simple yet effective solutions that make a radical impact on your brand&apos;s future.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/why-us"
              className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/25 overflow-hidden"
            >
              <span className="relative z-10">Why Choose Us</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-blue-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </a>
            <a 
              href="/mission"
              className="group px-8 py-4 border-2 border-white/20 rounded-full font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Our Mission</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
