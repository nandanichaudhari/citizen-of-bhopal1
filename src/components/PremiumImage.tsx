/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface PremiumImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  fallbackType?: 'scenic' | 'news' | 'profile' | 'video' | 'business' | 'nature';
}

const LOCAL_FALLBACKS: Record<string, string> = {
  scenic: '/assets/placeholders/hero-fallback.jpg',
  news: '/assets/placeholders/news-fallback.jpg',
  profile: '/assets/placeholders/profile-fallback.jpg',
  video: '/assets/placeholders/video-fallback.jpg',
  business: '/assets/placeholders/business-fallback.jpg',
  nature: '/assets/placeholders/news-fallback.jpg',
};

const FALLBACKS = {
  scenic: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800',
  news: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800',
  profile: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300',
  video: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800',
  business: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800',
  nature: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800',
};

// Generates an elegant black and gold SVG fallback inline so that we NEVER show a broken image icon.
const getBase64Fallback = (text: string) => {
  const cleanText = text.replace(/[^\w\s\u0900-\u097F]/g, '').slice(0, 32) || 'Citizen of Bhopal';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1C1C1C"/>
        <stop offset="100%" stop-color="#0A0A0A"/>
      </linearGradient>
      <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#D4AF37"/>
        <stop offset="100%" stop-color="#F4E4BC"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>
    <circle cx="400" cy="300" r="220" fill="#D4AF37" opacity="0.02" filter="blur(50px)"/>
    <rect x="40" y="40" width="720" height="520" rx="16" fill="none" stroke="#D4AF37" stroke-width="1.5" stroke-opacity="0.15"/>
    <g transform="translate(400, 240)" text-anchor="middle">
      <path d="M-25,-25 L25,-25 L35,0 L25,25 L-25,25 L-35,0 Z" fill="url(#gold)" opacity="0.8"/>
      <text y="5" font-family="'Cinzel', 'Playfair Display', serif" font-weight="900" font-size="14" fill="#0A0A0A">COB</text>
    </g>
    <text x="400" y="330" font-family="'Inter', sans-serif" font-size="16" font-weight="bold" fill="#D4AF37" text-anchor="middle" letter-spacing="3">${cleanText.toUpperCase()}</text>
    <text x="400" y="365" font-family="'Inter', sans-serif" font-size="11" font-weight="500" fill="#FFFFFF" opacity="0.4" text-anchor="middle" letter-spacing="1">PREMIUM NEWS PORTAL</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const PremiumImage: React.FC<PremiumImageProps> = ({
  src,
  alt,
  className = '',
  fallbackType = 'news',
  loading = 'lazy',
  decoding = 'async',
  ...props
}) => {
  const [imageSrc, setImageSrc] = useState<string>(src);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [errorCount, setErrorCount] = useState<number>(0);

  // Sync state if source changes
  useEffect(() => {
    setImageSrc(src);
    setIsLoading(true);
    setHasError(false);
    setErrorCount(0);
  }, [src]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    if (errorCount === 0) {
      // First error: Try local pre-defined high-quality fallback asset path
      setErrorCount(1);
      const category = fallbackType || 'news';
      setImageSrc(LOCAL_FALLBACKS[category] || LOCAL_FALLBACKS.news);
    } else if (errorCount === 1) {
      // Second error: Try premium unsplash fallback of corresponding category
      setErrorCount(2);
      setImageSrc(FALLBACKS[fallbackType]);
    } else if (errorCount === 2) {
      // Third error: Try picsum seed as standard fallback
      setErrorCount(3);
      setImageSrc(`https://picsum.photos/seed/${encodeURIComponent(alt)}/800/600`);
    } else {
      // Fourth error: Fallback to local high-end SVG (failsafe, zero network required)
      setHasError(true);
      setIsLoading(false);
      setImageSrc(getBase64Fallback(alt));
    }
  };

  return (
    <div className={`relative overflow-hidden w-full h-full select-none ${className}`}>
      {/* Skeleton Placeholder */}
      {isLoading && (
        <div className="absolute inset-0 bg-[#161616] flex items-center justify-center animate-pulse z-10">
          <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
        </div>
      )}

      {/* Actual Image Element */}
      <img
        src={imageSrc}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={handleLoad}
        onError={handleError}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          isLoading ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
        }`}
        {...props}
      />
    </div>
  );
};
