'use client';

import Image from 'next/image';
import React from 'react';

type LogosMarqueeProps = {
  logos?: { src: string; alt: string; width?: number; height?: number }[];
  speedSeconds?: number; // lower = faster
};

const defaultLogos = [
  { src: '/logo/egas-300x300.jpg', alt: 'Next.js', width: 96, height: 24 },
  { src: '/logo/egypt-gas.png', alt: 'Vercel', width: 96, height: 24 },
  { src: '/logo/Fayum-Gas.jpg', alt: 'Globe', width: 96, height: 24 },
  { src: '/logo/gasco-300x184.png', alt: 'Window', width: 96, height: 24 },
  { src: '/logo/GASTON-300x186.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/INGAS.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Maya-Gas.jpg', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Modern-gas-300x92.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/NatGas.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Nubaria.jpg', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Overseas-Gas.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Syanco.jpg', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Taqa-1-300x167.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/TotalEnergies_logo-300x219.webp', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Town-Gas-300x135.png', alt: 'File', width: 96, height: 24 },
  { src: '/logo/Trans-Gas.bmp', alt: 'File', width: 96, height: 24 },

];

export default function LogosMarquee({ logos = defaultLogos, speedSeconds = 18 }: LogosMarqueeProps) {
  
  return (
    <div className="w-full overflow-hidden py-6 select-none">
      <div className="relative">
        <div
          className="flex gap-10 items-center will-change-transform whitespace-nowrap min-w-[200%]"
          style={{
            animation: `marquee ${speedSeconds}s linear infinite`,
          }}
        >
          {logos.map((logo, idx) => (
            <div
              key={`${logo.alt}-${idx}`}
              className="shrink-0 transition-transform duration-300 ease-out will-change-transform hover:-translate-y-1.5"
            >
              <Image
                className="block h-8 w-auto sm:h-9"
                src={logo.src}
                alt={logo.alt}
                width={logo.width ?? 96}
                height={logo.height ?? 24}
              />
            </div>
          ))}
          {logos.map((logo, idx) => (
            <div
              key={`dup-${logo.alt}-${idx}`}
              className="shrink-0 transition-transform duration-300 ease-out will-change-transform hover:-translate-y-1.5"
              aria-hidden
            >
              <Image
                className="block h-8 w-auto sm:h-9"
                src={logo.src}
                alt={logo.alt}
                width={logo.width ?? 96}
                height={logo.height ?? 24}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        /* Prevent gaps by ensuring images have no extra margins */
        :global(img) { display: block; }
      `}</style>
    </div>
  );
}


