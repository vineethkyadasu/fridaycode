"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Image from "next/image";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TeamMemberProps {
  name: string;
  role?: string;
  index: number;
  imageSrc?: string;
}

function TeamMemberCard({ name, role, index, imageSrc }: TeamMemberProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: cardRef.current,
      start: "top 85%",
      onEnter: () => {
        if (cardRef.current) {
          gsap.fromTo(
            cardRef.current,
            {
              opacity: 0,
              y: 60,
              scale: 0.8,
              rotationY: 15,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotationY: 0,
              duration: 1,
              delay: index * 0.15,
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
      ref={cardRef}
      className="group relative bg-gradient-to-br from-gray-900/80 to-gray-800/60 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-white/20 hover:bg-gradient-to-br hover:from-gray-800/90 hover:to-gray-700/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
    >
      {/* Profile Image */}
      <div className="relative mb-6 mx-auto w-32 h-32">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center border-2 border-white/10 group-hover:border-cyan-400/30 transition-all duration-500">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={name}
              width={128}
              height={128}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <div className="text-4xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">
              {name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
          )}
        </div>
        {/* Animated ring */}
        <div className="absolute inset-0 rounded-full border-2 border-cyan-400/0 group-hover:border-cyan-400/50 transition-all duration-500 animate-pulse" />
      </div>

      {/* Name */}
      <h3 className="text-2xl font-bold text-center mb-2 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 group-hover:bg-clip-text transition-all duration-300">
        {name}
      </h3>

      {/* Role */}
      {role && (
        <p className="text-gray-400 text-center text-sm uppercase tracking-wider group-hover:text-gray-300 transition-colors duration-300">
          {role}
        </p>
      )}

      {/* Decorative element */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" />

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}

export default function TeamPage() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const teamGridRef = useRef<HTMLDivElement>(null);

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

  const heroTitle = `Our <span class="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Team</span>`;

  const teamMembers = [
    {
      name: "Muthusaravanan",
      role: "Founder & Creative Director"
    },
    {
      name: "Srinivas",
      role: "Strategy Lead"
    },
    {
      name: "Veera Cuthino",
      role: "Creative Head"
    },
    {
      name: "Sravya MG",
      role: "Account Manager"
    },
    {
      name: "Pradeep Sharma",
      role: "Technical Lead"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection
        title={heroTitle}
        subtitle="The masterminds behind The Friday Code."
        backgroundImage="/projects-img-7.jpg"
        titleClassName="text-white"
        subtitleClassName="text-gray-200"
      />

      {/* Team Introduction */}
      <section className="py-24 px-6 lg:px-12 bg-gradient-to-br from-black via-gray-900/30 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
            Meet the{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Masterminds
            </span>
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Our diverse team brings together creativity, strategy, and technical expertise 
            to solve complex brand challenges. Each member contributes their unique perspective 
            to create solutions that truly make a difference.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section 
        ref={teamGridRef}
        className="py-24 px-6 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {teamMembers.map((member, index) => (
              <TeamMemberCard
                key={member.name}
                name={member.name}
                role={member.role}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Team Values Section */}
      <section className="py-24 px-6 lg:px-12 bg-gradient-to-r from-gray-900/50 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                United by
              </span>{" "}
              Shared Values
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl border border-white/10">
              <div className="text-4xl mb-4">🚀</div>
              <h4 className="text-xl font-bold mb-4 text-cyan-400">Innovation</h4>
              <p className="text-gray-300">
                We constantly push boundaries and explore new possibilities to deliver cutting-edge solutions.
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-white/10">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="text-xl font-bold mb-4 text-blue-400">Collaboration</h4>
              <p className="text-gray-300">
                Our strength lies in working together, combining diverse skills and perspectives.
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-white/10">
              <div className="text-4xl mb-4">💡</div>
              <h4 className="text-xl font-bold mb-4 text-purple-400">Excellence</h4>
              <p className="text-gray-300">
                We&apos;re committed to delivering exceptional quality in everything we create.
              </p>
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
            Ready to Work{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Together
            </span>?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Our team is excited to tackle your next challenge. Let&apos;s create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/services"
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 overflow-hidden"
            >
              <span className="relative z-10">Start a Project</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent rounded-full translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </a>
            <a 
              href="/about"
              className="group px-8 py-4 border-2 border-white/20 rounded-full font-semibold text-lg hover:border-white/40 hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
