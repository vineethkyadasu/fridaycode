"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface FeatureBlockProps {
  title: string;
  description: string;
  index: number;
}

function FeatureBlock({ title, description, index }: FeatureBlockProps) {
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: blockRef.current,
      start: "top 85%",
      onEnter: () => {
        if (blockRef.current) {
          gsap.fromTo(
            blockRef.current,
            {
              opacity: 0,
              y: 50,
              scale: 0.9,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: "power3.out",
            }
          );
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [index]);

  return (
    <div
      ref={blockRef}
      className="group p-8 bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-white/20 hover:bg-gradient-to-br hover:from-gray-800/60 hover:to-gray-700/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
    >
      <h3 className="text-xl font-bold uppercase tracking-wider mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 group-hover:bg-clip-text transition-all duration-300">
        {title}
      </h3>
      <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
        {description}
      </p>
      <div className="mt-6 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
}

export default function WhyUsPage() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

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

  const heroTitle = `We&apos;re <span class="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">different</span>, let&apos;s tell you why!`;

  const features = [
    {
      title: "DISRUPTIVE IDEATIONS",
      description: "Crafting bold ideas that break clutter and spark conversations. We don&apos;t follow trends — we create them."
    },
    {
      title: "DRIVEN CORE TEAM",
      description: "Driven by curiosity, creativity, and a love for solving brand challenges. Our passion fuels every project."
    },
    {
      title: "SWIFT EXECUTION",
      description: "Delivering high-quality solutions at the speed today&apos;s brands demand. Fast doesn&apos;t mean compromised."
    },
    {
      title: "AGILE & ADAPTABLE",
      description: "Staying flexible to align with evolving market dynamics. We pivot when needed, always staying ahead."
    },
    {
      title: "DATA-BACKED CREATIVITY",
      description: "Blending cultural insights and analytics with bold imagination. Every creative decision is informed."
    },
    {
      title: "360° SOLUTIONS",
      description: "From strategy to execution, we take complete accountability. One team, complete solutions."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection
        title={heroTitle}
        subtitle="We approach each brand&apos;s requirement like a puzzle — every challenge deserves a mastermind solution."
        backgroundImage="/projects-img-6.jpg"
        titleClassName="text-white"
        subtitleClassName="text-gray-200"
      />

      {/* Features Grid Section */}
      <section 
        ref={featuresRef}
        className="py-24 px-6 lg:px-12 bg-gradient-to-br from-black via-gray-900/50 to-black"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              What Makes Us{" "}
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                Unique
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-pink-500 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureBlock
                key={feature.title}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Differentiator Section */}
      <section className="py-24 px-6 lg:px-12 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl lg:text-4xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              Every Challenge
            </span>{" "}
            Deserves a{" "}
            <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              Mastermind Solution
            </span>
          </h3>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
            We don&apos;t believe in one-size-fits-all approaches. Each brand is unique, 
            and each challenge requires a tailored strategy that reflects your brand&apos;s 
            individual identity and goals.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">9+</div>
              <p className="text-gray-400">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500 mb-2">100+</div>
              <p className="text-gray-400">Brands Transformed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-500 mb-2">∞</div>
              <p className="text-gray-400">Creative Possibilities</p>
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
            Ready to Experience{" "}
            <span className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              The Difference
            </span>?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's solve your brand's puzzle together. Discover how our unique approach can transform your challenges into opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/team"
              className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/25 overflow-hidden"
            >
              <span className="relative z-10">Meet Our Team</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </a>
            <a 
              href="/services"
              className="group px-8 py-4 border-2 border-white/20 rounded-full font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Our Services</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
