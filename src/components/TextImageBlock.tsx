"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TextImageBlockProps {
  title: string;
  content: string[];
  imageSrc: string;
  imageAlt: string;
  imageOnLeft?: boolean;
  className?: string;
  titleGradient?: string;
}

export default function TextImageBlock({
  title,
  content,
  imageSrc,
  imageAlt,
  imageOnLeft = true,
  className = "",
  titleGradient = "from-blue-400 to-purple-500"
}: TextImageBlockProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      onEnter: () => {
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            {
              opacity: 0,
              scale: 1.1,
              x: imageOnLeft ? -50 : 50,
            },
            {
              opacity: 1,
              scale: 1,
              x: 0,
              duration: 1.2,
              ease: "power3.out",
            }
          );

          // Add subtle parallax to the image
          ScrollTrigger.create({
            trigger: imageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              if (imageRef.current) {
                const img = imageRef.current.querySelector('img');
                if (img) {
                  gsap.to(img, {
                    y: self.progress * 50,
                    duration: 0.3,
                    ease: "none",
                  });
                }
              }
            },
          });
        }

        if (textRef.current) {
          gsap.fromTo(
            textRef.current,
            {
              opacity: 0,
              y: 50,
              x: imageOnLeft ? 50 : -50,
            },
            {
              opacity: 1,
              y: 0,
              x: 0,
              duration: 1.2,
              delay: 0.3,
              ease: "power3.out",
            }
          );
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [imageOnLeft]);

  return (
    <section
      ref={sectionRef}
      className={`py-24 px-6 lg:px-12 max-w-7xl mx-auto ${className}`}
    >
      <div className={`grid lg:grid-cols-2 gap-16 items-center ${imageOnLeft ? '' : 'lg:grid-flow-dense'}`}>
        {/* Image */}
        <div
          ref={imageRef}
          className={`relative overflow-hidden rounded-2xl group ${imageOnLeft ? '' : 'lg:col-start-2'}`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={500}
            height={500}
            className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Text Content */}
        <div ref={textRef} className={`space-y-8 ${imageOnLeft ? '' : 'lg:col-start-1'}`}>
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {title.split(' ').map((word, index) => {
                // Check if this word should be highlighted (you can customize this logic)
                const shouldHighlight = word.toLowerCase().includes('story') || 
                                      word.toLowerCase().includes('friday') ||
                                      word.toLowerCase().includes('our');
                
                return shouldHighlight ? (
                  <span key={index} className={`bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent`}>
                    {word}{' '}
                  </span>
                ) : (
                  <span key={index}>{word} </span>
                );
              })}
            </h2>
            <div className={`w-20 h-1 bg-gradient-to-r ${titleGradient} mb-8`} />
          </div>

          <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
            {content.map((paragraph, index) => (
              <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
