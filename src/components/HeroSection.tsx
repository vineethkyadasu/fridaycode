"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  backgroundGradient?: string;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  children?: React.ReactNode;
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  backgroundGradient = "from-blue-900/30 via-purple-900/20 to-black",
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  children
}: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Hero title animation
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          delay: 0.5,
          ease: "power3.out",
        }
      );
    }

    // Hero subtitle animation
    if (subtitleRef.current && subtitle) {
      gsap.fromTo(
        subtitleRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 1,
          ease: "power3.out",
        }
      );
    }
  }, [title, subtitle]);

  return (
    <section
      ref={heroRef}
      className={`relative h-screen flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Background */}
      {backgroundImage ? (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt="Hero Background"
            layout="fill"
            objectFit="cover"
            quality={100}
            priority
            className="brightness-110 contrast-110 saturate-125"
          />
        </div>
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${backgroundGradient}`} />
      )}
      
      {/* Animated background elements for non-image backgrounds */}
      {!backgroundImage && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      )}

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <h1
          ref={titleRef}
          className={`text-[clamp(3rem,8vw,6rem)] font-light leading-[0.9] tracking-[-0.02em] mb-8 ${titleClassName}`}
          dangerouslySetInnerHTML={{ __html: title }}
        />
        {subtitle && (
          <p
            ref={subtitleRef}
            className={`text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed ${subtitleClassName}`}
          >
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
