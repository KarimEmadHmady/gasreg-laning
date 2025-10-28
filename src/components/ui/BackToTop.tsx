"use client";

import { useEffect, useState } from 'react';

type BackToTopProps = {
  threshold?: number;
};

export default function BackToTop({ threshold = 300 }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > threshold;
      if (shouldShow !== isVisible) {
        setIsVisible(shouldShow);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold, isVisible]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={handleClick}
      aria-label="Back to top"
      className="fixed bottom-6 cursor-pointer right-6 z-50 rounded-full bg-[#00a997] text-white shadow-lg hover:bg-[#008d80] focus:outline-none focus:ring-2 focus:ring-[#00a997] focus:ring-offset-2 transition-colors w-12 h-12 flex items-center justify-center"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path d="M12 5.5a1 1 0 0 1 .7.29l6 6a1 1 0 1 1-1.4 1.42L12 8.41l-5.3 4.8a1 1 0 1 1-1.4-1.42l6-5.4A1 1 0 0 1 12 5.5z" />
      </svg>
    </button>
  );
}


