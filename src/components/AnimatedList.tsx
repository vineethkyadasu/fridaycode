"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedListItem {
  text: string;
  icon?: string;
}

interface AnimatedListProps {
  items: AnimatedListItem[];
  title?: string;
  gradient?: string;
  className?: string;
  staggerDelay?: number;
}

export default function AnimatedList({
  items,
  title,
  gradient = "from-blue-500 to-cyan-500",
  className = "",
  staggerDelay = 0.1
}: AnimatedListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 80%",
      onEnter: () => {
        // Animate title if present
        if (titleRef.current && title) {
          gsap.fromTo(
            titleRef.current,
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            }
          );
        }

        // Animate list items with stagger
        itemRefs.current.forEach((item, index) => {
          if (item) {
            gsap.fromTo(
              item,
              {
                opacity: 0,
                y: 40,
                x: index % 2 === 0 ? -30 : 30,
              },
              {
                opacity: 1,
                y: 0,
                x: 0,
                duration: 0.6,
                delay: (title ? 0.3 : 0) + index * staggerDelay,
                ease: "back.out(1.7)",
              }
            );
          }
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [title, staggerDelay]);

  return (
    <div ref={containerRef} className={`space-y-6 ${className}`}>
      {title && (
        <h3 
          ref={titleRef}
          className="text-2xl font-bold mb-8 text-white"
        >
          {title}
        </h3>
      )}
      
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className="group p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:bg-white/10"
          >
            <div className="flex items-center space-x-4">
              {item.icon && (
                <div className="text-2xl group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
              )}
              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${gradient} group-hover:scale-125 transition-transform duration-300`} />
              <span className="text-lg font-medium text-white group-hover:text-gray-100 transition-colors duration-300">
                {item.text}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
