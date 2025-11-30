"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface MediaEmbedProps {
  url: string;
  title: string;
  className?: string;
}

export default function MediaEmbed({ url, title, className = "" }: MediaEmbedProps) {
  const embedRef = useRef<HTMLDivElement>(null);
  const [embedHtml, setEmbedHtml] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generateEmbed = () => {
      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        // Extract YouTube video ID
        let videoId = '';
        if (url.includes('youtube.com/watch?v=')) {
          videoId = url.split('v=')[1]?.split('&')[0] || '';
        } else if (url.includes('youtu.be/')) {
          videoId = url.split('youtu.be/')[1]?.split('?')[0] || '';
        } else if (url.includes('youtube.com/@')) {
          // For channel links, show a preview card instead
          setEmbedHtml(`
            <div class="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300">
              <div class="flex items-center space-x-4 mb-4">
                <div class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-semibold text-lg">${title}</h3>
                  <p class="text-gray-400 text-sm">YouTube Channel</p>
                </div>
              </div>
              <a href="${url}" target="_blank" rel="noopener noreferrer" 
                 class="inline-flex items-center px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-300 font-medium">
                Visit Channel
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
              </a>
            </div>
          `);
          setIsLoading(false);
          return;
        }

        if (videoId) {
          setEmbedHtml(`
            <div class="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
              <iframe
                src="https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&showinfo=0"
                title="${title}"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                class="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          `);
        }
      } else if (url.includes('instagram.com')) {
        // Extract Instagram post ID
        const postMatch = url.match(/\/p\/([A-Za-z0-9_-]+)/);
        if (postMatch) {
          const postId = postMatch[1];
          setEmbedHtml(`
            <div class="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-gray-800 hover:border-gray-700 transition-colors duration-300">
              <div class="flex items-center space-x-4 mb-4">
                <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-semibold text-lg">${title}</h3>
                  <p class="text-gray-400 text-sm">Instagram Post</p>
                </div>
              </div>
              <a href="${url}" target="_blank" rel="noopener noreferrer" 
                 class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all duration-300 font-medium">
                View Post
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                </svg>
              </a>
            </div>
          `);
        }
      }
      
      setIsLoading(false);
    };

    generateEmbed();
  }, [url, title]);

  useEffect(() => {
    if (!isLoading && embedRef.current) {
      gsap.fromTo(
        embedRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className={`animate-pulse bg-gray-800 rounded-xl aspect-video ${className}`}>
        <div className="flex items-center justify-center h-full">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={embedRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: embedHtml }}
    />
  );
}



