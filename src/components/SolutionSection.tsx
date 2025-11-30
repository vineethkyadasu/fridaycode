"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MediaEmbed from "./MediaEmbed";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SolutionSectionProps {
  title: string;
  description: string;
  caseStudyTitle?: string;
  caseStudyUrl?: string;
  index: number;
  className?: string;
}

export default function SolutionSection({
  title,
  description,
  caseStudyTitle,
  caseStudyUrl,
  index,
  className = ""
}: SolutionSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  const isEven = index % 2 === 0;

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const media = mediaRef.current;
    const titleEl = titleRef.current;
    const descEl = descRef.current;

    if (!section) return;

    // Create scroll trigger for the section
    ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      onEnter: () => {
        // Animate title
        if (titleEl) {
          gsap.fromTo(
            titleEl,
            {
              opacity: 0,
              y: 60,
              x: isEven ? -30 : 30,
            },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration: 1,
              ease: "power3.out",
            }
          );
        }

        // Animate description
        if (descEl) {
          gsap.fromTo(
            descEl,
            {
              opacity: 0,
              y: 40,
              x: isEven ? -20 : 20,
            },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration: 1,
              delay: 0.2,
              ease: "power3.out",
            }
          );
        }

        // Animate media
        if (media) {
          gsap.fromTo(
            media,
            {
              opacity: 0,
              scale: 0.9,
              x: isEven ? 50 : -50,
            },
            {
              opacity: 1,
              scale: 1,
              x: 0,
              duration: 1.2,
              delay: 0.4,
              ease: "power3.out",
            }
          );
        }

        // Add subtle parallax effect
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          onUpdate: (self) => {
            if (content) {
              gsap.to(content, {
                y: self.progress * 30,
                duration: 0.3,
                ease: "none",
              });
            }
            if (media) {
              gsap.to(media, {
                y: self.progress * -20,
                duration: 0.3,
                ease: "none",
              });
            }
          },
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [index, isEven]);

  return (
    <section
      ref={sectionRef}
      className={`py-20 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto ${className}`}
    >
      <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
        {/* Content */}
        <div
          ref={contentRef}
          className={`space-y-8 ${!isEven ? 'lg:col-start-2' : ''}`}
        >
          <div className="space-y-6">
            <h2
              ref={titleRef}
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
            >
              {title.split(' ').map((word, wordIndex) => {
                const shouldHighlight = wordIndex === 0; // Highlight first word
                return shouldHighlight ? (
                  <span
                    key={wordIndex}
                    className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
                  >
                    {word}{' '}
                  </span>
                ) : (
                  <span key={wordIndex} className="text-white">
                    {word}{' '}
                  </span>
                );
              })}
            </h2>
            
            {/* Decorative line */}
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full" />
          </div>

          <p
            ref={descRef}
            className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-xl"
          >
            {description}
          </p>

          {caseStudyTitle && caseStudyUrl && (
            <div className="pt-4">
              <div className="inline-flex items-center space-x-3 text-sm text-gray-400 mb-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span className="font-medium">Case Study: {caseStudyTitle}</span>
              </div>
            </div>
          )}
        </div>

        {/* Media */}
        <div
          ref={mediaRef}
          className={`${!isEven ? 'lg:col-start-1' : ''}`}
        >
          {caseStudyUrl ? (
            <MediaEmbed
              url={caseStudyUrl}
              title={caseStudyTitle || title}
              className="w-full"
            />
          ) : (
            <div className="w-full aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border border-gray-700">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-400 text-sm">Case study coming soon</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}



