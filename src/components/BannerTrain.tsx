"use client";
import { forwardRef, useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
// Make sure you have this type defined
type Slide = {
  title: string;
  href: string;
};

type Props = {
  slides: Slide[];
  activeIndex: number;
  onActiveChange: (i: number) => void;
  enableInteractiveEffects?: boolean;
  enableContinuousEffects?: boolean;
};

const BannerTrain = forwardRef<HTMLDivElement, Props>(function BannerTrain(
  {
    slides,
    activeIndex,
    onActiveChange,
    enableInteractiveEffects = true,
    enableContinuousEffects = false,
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStart = useRef({ x: 0, y: 0 });
  const isScrolling = useRef(false);

  useEffect(() => {
    if (typeof ref === "function") {
      ref(containerRef.current!);
    } else if (ref && "current" in ref && containerRef.current) {
      (ref as React.MutableRefObject<HTMLDivElement>).current = containerRef.current;
    }
  }, [ref]);

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
  const targetIndex = (index + slides.length) % slides.length;
      if (targetIndex === activeIndex) return;
      setIsTransitioning(true);
      onActiveChange(targetIndex);
      setTimeout(() => setIsTransitioning(false), 600);
    },
    [activeIndex, slides.length, isTransitioning, onActiveChange]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enableInteractiveEffects) return;
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling.current || isTransitioning) {
        e.preventDefault();
        return;
      }
      const { deltaX, deltaY } = e;
      if (Math.abs(deltaX) > 30 || Math.abs(deltaY) > 30) {
        e.preventDefault();
        isScrolling.current = true;
        const direction = Math.sign(Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY);
        goToSlide(activeIndex + direction);
        setTimeout(() => { isScrolling.current = false; }, 600);
      }
    };
    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [activeIndex, isTransitioning, goToSlide, enableInteractiveEffects]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enableInteractiveEffects) return;
    const handleTouchStart = (e: TouchEvent) => {
      touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (isScrolling.current || isTransitioning) return;
      const deltaX = e.changedTouches[0].clientX - touchStart.current.x;
      if (Math.abs(deltaX) > 20) {
        isScrolling.current = true;
        goToSlide(activeIndex + (deltaX > 0 ? -1 : 1));
        setTimeout(() => { isScrolling.current = false; }, 600);
      }
    };
    container.addEventListener("touchstart", handleTouchStart);
    container.addEventListener("touchend", handleTouchEnd);
    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [activeIndex, isTransitioning, goToSlide, enableInteractiveEffects]);

  useEffect(() => {
    if (!enableInteractiveEffects) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") goToSlide(activeIndex + 1);
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") goToSlide(activeIndex - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, isTransitioning, goToSlide, enableInteractiveEffects]);

  return (
    <>
      <style jsx>{`
        @keyframes heartbeat { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes violetFlow {
          0% { 
            background-position: -100% 0;
            opacity: 0.8;
          }
          50% { 
            background-position: 0% 0;
            opacity: 1;
          }
          100% { 
            background-position: 100% 0;
            opacity: 0.8;
          }
        }
        @keyframes whiteBgExpand {
          0% { 
            width: 70%;
            opacity: 1;
          }
          100% { 
            width: 100%;
            opacity: 1;
          }
        }
        .train-container { transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
        .violet-bg {
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(139, 69, 255, 0.3) 20%, 
            rgba(139, 69, 255, 0.6) 50%, 
            rgba(139, 69, 255, 0.3) 80%, 
            transparent 100%);
          background-size: 200% 100%;
          animation: violetFlow 3s ease-in-out infinite;
        }
        .white-bg-animated {
          animation: whiteBgExpand 1.5s ease-out forwards;
        }
      `}</style>
      <section ref={containerRef} role="region" aria-label="Horizontal scrolling title train" className="fixed inset-0 w-screen h-screen overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto z-20 overflow-hidden">
          <div className="train-container flex items-center h-full" style={{ width: '100vw', transform: `translateX(${-activeIndex * 100}vw)`, willChange: 'transform' }}>
            {slides.map((slide, index) => (
              <div key={slide.title + index} className="flex items-center justify-center h-full flex-shrink-0" style={{ width: '100vw' }}>
                <div className="flex items-center w-full">
                  <div className="w-[22vw] flex justify-end pr-2">
                    <h1
                      className={`text-[clamp(3rem,10vw,12rem)] font-bebas-neue font-black uppercase tracking-[0.05em] leading-[0.85] bg-white rounded-lg px-2 py-1 md:px-4 md:py-2 whitespace-nowrap cursor-pointer transition-all duration-300 hover:opacity-80 select-none ${
                        // REFINED FIX: Use conditional classes for opacity
                        index === activeIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ fontWeight: 400,  color: 'black', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', backgroundSize: '200% 200%' }}
                      onClick={() => goToSlide(index - 1)}
                    >
                      {slides[(index - 1 + slides.length) % slides.length].title}
                    </h1>
                  </div>

                  <div className="w-[2vw]" />

                  <div className="w-[52vw] flex justify-center">
                    <Link href={slide.href} className="block group relative overflow-hidden rounded-sm">
                      <div 
                        key={`white-bg-${activeIndex}-${index}`}
                        className="absolute top-0 left-0 h-full bg-white white-bg-animated" 
                      />
                      <div className="absolute top-0 left-0 h-full w-full violet-bg" />
                      <h1 className="relative text-[clamp(3rem,10vw,12rem)] font-bebas-neue font-black uppercase tracking-[0.05em] leading-[0.85] px-2 py-1 md:px-4 md:py-2 whitespace-nowrap cursor-pointer select-none" style={{ color: "black", fontWeight: 400 }}>
                        {slide.title}
                        <span className="text-black/60 font-light ml-1" style={{ animation: 'heartbeat 1.2s ease-in-out infinite', verticalAlign: 'baseline', display: 'inline' }}>_</span>
                      </h1>
                    </Link>
                  </div>

                  <div className="w-[2vw]" />

                  <div className="w-[22vw] flex justify-start pl-2">
                    <h1
                       className={`text-[clamp(3rem,10vw,12rem)] font-bebas-neue font-black uppercase tracking-[0.05em] leading-[0.85] bg-white/90 rounded-lg px-2 py-1 md:px-4 md:py-2 whitespace-nowrap cursor-pointer transition-all duration-300 hover:opacity-80 select-none ${
                        // REFINED FIX: Use conditional classes for opacity
                        index === activeIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ fontWeight: 400,  color: 'white', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', backgroundSize: '200% 200%' }}
                      onClick={() => goToSlide(index + 1)}
                    >
                      {slides[(index + 1) % slides.length].title}
                    </h1>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* UI Elements */}
        {/* Social Media Links - Bottom Left */}
        <div className="fixed bottom-6 md:bottom-10 left-6 md:left-10 z-50">
          <div className="flex items-center space-x-4">
            <a href="#" className="text-white hover:text-white/60 transition-colors duration-300" aria-label="Behance">
              <svg className="w-4 h-4 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.655.108 1.47.108 2.297 0 .42-.024.816-.073 1.174-.102.631-.305 1.093-.635 1.512-.442.547-.635.73-.635.73zm-6.89-5.435c-.135.821-.67 1.4-1.531 1.4-.804 0-1.346-.529-1.346-1.4 0-.871.542-1.4 1.346-1.4.861 0 1.396.579 1.531 1.4zm-9.574 6.17c-1.946 0-3.466-1.326-3.466-3.466 0-2.14 1.52-3.466 3.466-3.466 1.946 0 3.466 1.326 3.466 3.466 0 2.14-1.52 3.466-3.466 3.466zm0-1.4c1.19 0 1.97-.78 1.97-2.066 0-1.286-.78-2.066-1.97-2.066-1.19 0-1.97.78-1.97 2.066 0 1.286.78 2.066 1.97 2.066z"/>
              </svg>
            </a>
            
            <a href="#" className="text-white hover:text-white/60 transition-colors duration-300" aria-label="Pinterest">
              <svg className="w-4 h-4 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
              </svg>
            </a>
            
            <a href="#" className="text-white hover:text-white/60 transition-colors duration-300" aria-label="Twitter">
              <svg className="w-4 h-4 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            
            <a href="#" className="text-white hover:text-white/60 transition-colors duration-300" aria-label="Facebook">
              <svg className="w-4 h-4 lg:w-6 lg:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Contact Details - Bottom Right */}
        <div className="fixed bottom-6 md:bottom-10 right-6 md:right-10 z-50">
          <div className="text-right space-y-1">
            <div className="text-white text-xs font-light tracking-wide">
              +911141667730
            </div>
            <div className="text-white text-xs font-light tracking-wide">
              pingme@thefridaycode.com
            </div>
          </div>
        </div>

        {/* Counter - Bottom Right */}
        <div className="fixed bottom-20 md:bottom-24 right-6 md:right-10 z-50">
          <div className="text-white/50 text-sm md:text-base font-light tabular-nums">
            <span className="text-white font-medium">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            {' / '}
            {String(slides.length).padStart(2, '0')}
          </div>
        </div>

        {/* Scroll Indicator - Bottom Center (first slide only, desktop) */}
        {activeIndex === 0 && (
          <div className="fixed bottom-20 md:bottom-24 left-1/2 transform -translate-x-1/2 z-50 hidden md:block">
            <div className="flex flex-col items-center space-y-3 animate-bounce">
              <div className="text-white/40 text-xs tracking-widest uppercase">
                Scroll Down
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
            </div>
          </div>
        )}

        {/* Desktop Horizontal Scroll Hint */}
        {activeIndex === 0 && (
          <div className="fixed right-6 md:right-10 bottom-32 md:bottom-40 z-50 hidden md:block">
            <div className="flex flex-col items-center space-y-2 opacity-60 animate-pulse">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-white/50">
                  <path d="M5 12H19M16 9L19 12L16 15M8 9L5 12L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="text-white/40 text-xs font-light tracking-wide uppercase text-center">
                Scroll<br/>Left/Right
              </div>
            </div>
          </div>
        )}

        {/* Mobile Swipe Navigation Hint */}
        <div className="fixed bottom-20 md:bottom-24 left-1/2 transform -translate-x-1/2 z-50 md:hidden">
          <div className="flex items-center space-x-4 opacity-60 animate-pulse">
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 backdrop-blur-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-white/50">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <div className="flex items-center space-x-1">
              <div className="text-white/40 text-xs font-light tracking-wide uppercase">
                Swipe
              </div>
              <div className="flex items-center">
                <div className="w-4 h-px bg-white/30"></div>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-white/30 ml-1">
                  <path d="M6 9L12 12L6 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 backdrop-blur-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-white/50">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
});

export default BannerTrain;