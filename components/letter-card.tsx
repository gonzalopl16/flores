'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface LetterCardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LetterCard({ isOpen, onClose }: LetterCardProps) {
  const [isFullyOpened, setIsFullyOpened] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        overscrollBehaviorY: 'contain',
        touchAction: 'none'
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="letter-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[98vh] sm:max-h-[92vh] overflow-y-auto overscroll-contain mx-auto"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 0)',
          paddingTop: 'env(safe-area-inset-top, 0)',
          WebkitOverflowScrolling: 'touch'
        }}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={() => setIsFullyOpened(true)}
      >
        {/* Envelope animation container */}
        <div className="perspective">
          <div
            className="w-full bg-white sm:rounded-2xl sm:shadow-2xl overflow-hidden animate-open-letter rounded-t-2xl"
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: 'top',
            }}
          >
            {/* Header with close button */}
            <div 
              className="absolute top-0 right-0 z-10"
              style={{
                padding: 'max(0.75rem, env(safe-area-inset-top, 0.75rem)) max(0.75rem, env(safe-area-inset-right, 0.75rem)) 0.75rem 0.75rem'
              }}
            >
              <button
                onClick={onClose}
                className="bg-white hover:bg-gray-50 active:bg-gray-100 rounded-full shadow-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400 focus-visible:ring-offset-2 touch-manipulation"
                style={{
                  width: 'clamp(2.5rem, 10vw, 3rem)',
                  height: 'clamp(2.5rem, 10vw, 3rem)',
                  minWidth: '44px',
                  minHeight: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  WebkitTapHighlightColor: 'transparent'
                }}
                aria-label="Cerrar carta"
                type="button"
              >
                <X 
                  className="text-gray-600"
                  style={{
                    width: 'clamp(1.25rem, 5vw, 1.5rem)',
                    height: 'clamp(1.25rem, 5vw, 1.5rem)'
                  }}
                />
              </button>
            </div>

            {/* Letter content */}
            <div 
              className="animate-slide-in-content"
              style={{
                padding: 'clamp(1rem, 3.5vw, 2rem)',
                paddingTop: 'max(3rem, calc(env(safe-area-inset-top, 0) + 3rem))'
              }}
            >
              {/* Decorative top border */}
              <div 
                className="w-full bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full"
                style={{
                  height: 'clamp(2px, 0.5vw, 4px)',
                  marginBottom: 'clamp(0.75rem, 2vw, 1rem)'
                }}
              />

              {/* Flowers image */}
              <div 
                className="flex justify-center"
                style={{
                  marginBottom: 'clamp(0.75rem, 2vw, 1rem)'
                }}
              >
                <div 
                  className="relative w-full max-w-xs"
                  style={{
                    height: 'clamp(8rem, 25vw, 12rem)'
                  }}
                >
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ty8pE4GObKPqFzzXONhGsyD0AE6HhQ.png"
                    alt="Ramo de flores románticas con tonos rosados y morados"
                    fill
                    className="object-contain drop-shadow-lg"
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 28rem, 32rem"
                  />
                </div>
              </div>

              {/* Love message */}
              <div 
                className="text-center"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'clamp(0.5rem, 1.5vw, 0.875rem)'
                }}
              >
                <h2 
                  id="letter-title"
                  className="font-serif text-pink-600 drop-shadow-sm text-balance"
                  style={{
                    fontSize: 'clamp(1.35rem, 3.5vw + 0.25rem, 2rem)',
                    lineHeight: '1.2'
                  }}
                >
                  Ohayo Mishi
                </h2>

                <p 
                  className="text-gray-700 font-light italic text-pretty"
                  style={{
                    fontSize: 'clamp(0.875rem, 2vw + 0.15rem, 1.05rem)',
                    lineHeight: '1.55'
                  }}
                >
                  Desde que te conocí, mi mundo se llenó de color, cada día es una oportunidad de conocerte mas, aunkhe sea solo un pokhito :'
                </p>

                <p 
                  className="text-gray-600 text-pretty"
                  style={{
                    fontSize: 'clamp(0.8rem, 1.8vw + 0.15rem, 0.975rem)',
                    lineHeight: '1.6'
                  }}
                >
                  Se khe puedo ser despistado o incluso un poco raro, torpe, enfemo y F, pero se khe puedo contar contigo para todo, gracias por ser mi socia en el crimen xd (Se khe puedo contar contigo para enterrar un cadaver)
                  <br />
                  Quiero agradecerte por ser khomo eres, por tu paciencia, por tu apoyo incondicional y por hacerme sentir amado cada día. Khiero estar para tú siempre y ten por seguro khe puedes contar conmigo para lo khe sea :3
                </p>

                <p 
                  className="text-pink-500 font-serif italic text-balance"
                  style={{
                    fontSize: 'clamp(0.875rem, 2vw + 0.15rem, 1.05rem)',
                    paddingTop: 'clamp(0.25rem, 1vw, 0.5rem)'
                  }}
                >
                  Que tu día sea bueno, disfruta de todo khe hagas y recuerda khe eres la mejor mishi tsundere otaku y re fujoshi xd
                  <br />
                  Eres mi favorita. Siempre...
                </p>

                {/* Musical reference with link */}
                <a
                  href="https://www.youtube.com/watch?v=JzQQL5ZXn08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 hover:text-purple-700 active:text-purple-800 font-medium underline decoration-2 underline-offset-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-400 focus-visible:ring-offset-2 rounded touch-manipulation"
                  style={{
                    fontSize: 'clamp(0.85rem, 1.8vw + 0.15rem, 0.975rem)',
                    WebkitTapHighlightColor: 'transparent'
                  }}
                >
                  You are the music in me 
                </a>

                {/* Signature */}
                <div 
                  className="space-y-1"
                  style={{
                    paddingTop: 'clamp(0.5rem, 1.5vw, 0.875rem)'
                  }}
                >
                  <p 
                    className="text-pink-600 font-serif"
                    style={{
                      fontSize: 'clamp(0.875rem, 1.8vw + 0.15rem, 1rem)'
                    }}
                  >
                    Feliz día del ño cumpleaños,
                  </p>
                  <p 
                    style={{
                      fontSize: 'clamp(1.15rem, 2.5vw, 1.35rem)'
                    }}
                    role="img"
                    aria-label="Corazones"
                  >
                    💕
                  </p>
                </div>
              </div>

              {/* Decorative bottom border */}
              <div 
                className="w-full bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-full"
                style={{
                  height: 'clamp(2px, 0.5vw, 4px)',
                  marginTop: 'clamp(0.75rem, 2vw, 1rem)'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
