"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Solutions", href: "/solutions" },
  { name: "Mission", href: "/mission" },
  { name: "Vision", href: "/vision" },
  { name: "Why Us", href: "/why-us" },
  { name: "Team", href: "/team" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  
  // Determine if we're on a light background page
  const isLightPage = pathname === '/services';
  const textColor = isLightPage ? 'text-gray-900' : 'text-white';
  const textColorHover = isLightPage ? 'hover:text-gray-600' : 'hover:text-white';
  const logoBackground = isLightPage ? 'bg-gray-900/10 border-gray-900/20 hover:bg-gray-900/20' : 'bg-white/10 border-white/20 hover:bg-white/20';
  const hamburgerColor = isLightPage ? 'bg-gray-900' : 'bg-white';

  // Entrance animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scroll
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: isVisible ? 1 : 0, 
          y: isVisible ? 0 : -20 
        }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 md:py-8">
          <div className="flex items-center justify-between pointer-events-auto">
            
            {/* Logo - Left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -20 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="flex items-center"
            >
              <Link 
                href="/" 
                className={`${logoBackground} backdrop-blur-sm rounded-lg px-3 py-2 border transition-all duration-300 cursor-pointer hover:scale-105`}
              >
                <Image
                  src="/logo.png"
                  alt="BOLDLAB Logo"
                  width={140}
                  height={48}
                  className="h-10 md:h-12 w-auto object-contain"
                  priority
                />
              </Link>
            </motion.div>

            {/* Desktop Navigation - Center */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -10 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="hidden md:flex items-center space-x-8 lg:space-x-12"
            >
              {navigationLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -10 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
                  className={`relative ${textColor}/80 hover:${textColor} text-xs lg:text-sm font-light tracking-wide transition-colors duration-300 group cursor-pointer`}
                >
                  {link.name}
                  
                  {/* Smooth center-expanding underline */}
                  <span className={`absolute -bottom-1 left-1/2 w-0 h-0.5 ${isLightPage ? 'bg-gray-900' : 'bg-white'} transition-all duration-300 ease-out group-hover:w-full group-hover:left-0 rounded-full`} style={{height: '2px'}} />
                </motion.a>
              ))}
            </motion.div>

            {/* Desktop Contact Button - Right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="hidden md:block"
            >
              <a
                href="tel:+1234567890"
                className={`inline-flex items-center space-x-2 px-4 py-2 ${logoBackground} backdrop-blur-sm rounded-lg border transition-all duration-300 hover:scale-105 group`}
              >
                <svg className={`w-4 h-4 ${textColor} group-hover:scale-110 transition-transform duration-300`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span className={`${textColor} text-sm font-medium tracking-wide`}>
                  Contact
                </span>
              </a>
            </motion.div>

            {/* Mobile Hamburger Menu */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              onClick={toggleMobileMenu}
              className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center group"
              aria-label="Toggle mobile menu"
            >
              {/* Hamburger lines with animation */}
              <span
                className={`block w-6 h-0.5 ${hamburgerColor} transition-all duration-300 transform ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : 'translate-y-0'
                }`}
              />
              <span
                className={`block w-6 h-0.5 ${hamburgerColor} transition-all duration-300 mt-1 ${
                  isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block w-6 h-0.5 ${hamburgerColor} transition-all duration-300 mt-1 transform ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-0'
                }`}
              />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-md z-50 md:hidden"
            >
              <div className="px-6 py-6">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center">
                    <Link 
                      href="/" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer"
                    >
                      <Image
                        src="/logo.png"
                        alt="BOLDLAB Logo"
                        width={120}
                        height={40}
                        className="h-8 w-auto object-contain"
                      />
                    </Link>
                  </div>
                  <button
                    onClick={toggleMobileMenu}
                    className="relative w-8 h-8 flex flex-col justify-center items-center"
                    aria-label="Close mobile menu"
                  >
                    <span className="block w-6 h-0.5 bg-white transform rotate-45 translate-y-1.5" />
                    <span className="block w-6 h-0.5 bg-white opacity-0" />
                    <span className="block w-6 h-0.5 bg-white transform -rotate-45 -translate-y-1.5" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="space-y-6">
                  {navigationLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="relative block text-white/80 hover:text-white text-lg font-light tracking-wide py-3 border-b border-white/10 transition-colors duration-300 group cursor-pointer"
                    >
                      {link.name}
                      
                      {/* Smooth center-expanding underline */}
                      <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-white transition-all duration-300 ease-out group-hover:w-full group-hover:left-0 rounded-full" style={{height: '2px'}} />
                    </motion.a>
                  ))}
                </nav>

                {/* Mobile Contact Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="mt-12 pt-6 border-t border-white/10"
                >
                  <a
                    href="tel:+1234567890"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center space-x-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 group"
                  >
                    <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                    <span className="text-white font-medium">
                      Contact Us
                    </span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
