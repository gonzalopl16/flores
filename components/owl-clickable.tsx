'use client';

import { useState } from 'react';
import Image from 'next/image';

interface OwlClickableProps {
  onClick: () => void;
}

export default function OwlClickable({ onClick }: OwlClickableProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full px-4 py-8 sm:py-12 gap-4 sm:gap-6 md:gap-8">
      {/* Decorative text */}
      <div className="text-center space-y-2 sm:space-y-3 md:space-y-4 mb-2 sm:mb-4 md:mb-8 max-w-xs sm:max-w-md md:max-w-none">
        <h1 
          className="font-serif text-pink-600 drop-shadow-lg text-balance"
          style={{
            fontSize: 'clamp(1.75rem, 5vw + 0.5rem, 3.75rem)',
            lineHeight: '1.2'
          }}
        >
          For u 🌺
        </h1>
        <p 
          className="text-gray-600 font-light italic text-balance"
          style={{
            fontSize: 'clamp(0.875rem, 2vw + 0.25rem, 1.125rem)',
            lineHeight: '1.6'
          }}
        >
          Fede khiere khe lacaricies :3
        </p>
      </div>

      {/* Owl image - clickable button */}
      <button
        className="relative transform group w-full flex justify-center items-center touch-manipulation focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400 focus-visible:ring-offset-2 rounded-full transition-transform duration-300 ease-out active:scale-95"
        style={{
          WebkitTapHighlightColor: 'transparent'
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        aria-label="Abrir carta romántica con sorpresa especial"
        type="button"
      >
        {/* Glow effect on hover - respects reduced motion */}
        <div 
          className={`absolute inset-0 -m-6 sm:-m-8 md:-m-12 rounded-full bg-gradient-to-r from-pink-200 via-purple-200 to-pink-200 blur-2xl transition-opacity duration-500 ${
            isHovering ? 'opacity-50' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        {/* Owl image with floating animation */}
        <div 
          className="relative flex-shrink-0 animate-float-subtle"
          style={{
            width: 'clamp(16rem, 50vw, 28rem)',
            height: 'clamp(18rem, 55vw, 28rem)',
          }}
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zPOilHAwbiM3dP16iTDmKKmYJ5RsKK.png"
            alt="Búho adorable sosteniendo una carta de amor"
            fill
            className="object-contain drop-shadow-2xl transition-transform duration-300 ease-out group-hover:scale-105 group-active:scale-100"
            priority
            sizes="(max-width: 640px) 12rem, (max-width: 768px) 16rem, (max-width: 1024px) 18rem, 24rem"
          />
        </div>

        {/* Hint text - appears on hover/focus */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 px-4 text-center pointer-events-none transition-all duration-300 ease-out ${
            isHovering
              ? 'opacity-100 bottom-0 translate-y-[calc(100%+1rem)]'
              : 'opacity-0 bottom-2 translate-y-[calc(100%+0.5rem)]'
          }`}
          style={{
            bottom: 'clamp(-2rem, -5vw, -1rem)'
          }}
          aria-hidden="true"
        >
          <p 
            className="text-pink-500 font-semibold whitespace-nowrap"
            style={{
              fontSize: 'clamp(0.875rem, 2vw, 1.125rem)'
            }}
          >
            Clickea a Fede :3
          </p>
        </div>
      </button>

      {/* Floating hearts decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 animate-float-hearts"
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>
    </div>
  );
}
