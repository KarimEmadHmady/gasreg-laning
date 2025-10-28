"use client";

import Image from "next/image";

type GalleryImage = {
  src: string;
  alt: string;
};

const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/gerss.webp", alt: "Gallery item 1" },
  { src: "/istockphoto-177743945-612x612-1.jpg", alt: "Gallery 2" },
  { src: "/photo-1509390288171-ce2088f7d08e-scaled.jpg", alt: "Gallery 3" },
  { src: "/lpg.jpg", alt: "Gallery 4" },
  { src: "/Ethylene_20Cracker-1.jpg", alt: "Gallery 5" },
  { src: "/Sumed-Storage-Tanks-1.png", alt: "Gallery 6" },
];

export default function GallerySection({ images = GALLERY_IMAGES }: { images?: GalleryImage[] }) {
  return (
    <section className="relative mt-16 sm:mt-24">
      <div className="mx-auto w-[92%]">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Gas Regulatory Authority</h2>
          <p className="text-sm sm:text-base text-foreground/70 mt-2">
            protecting consumer rights and promoting investment in the sector.
          </p>
        </div>
        {/* Responsive: 2 rows, up to 4 columns on md+; fewer on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[150px] sm:auto-rows-[180px] md:auto-rows-[200px] grid-flow-dense">
          {/* First 3 images: one big, one tall, one wide */}
          <figure className="group col-span-2 row-span-2 md:col-span-2 md:row-span-2 relative overflow-hidden rounded-xl border border-[#00a997]/20 bg-background/50 transition-transform duration-300 hover:-translate-y-1">
            <GalleryImg img={images[0]} />
          </figure>
          <figure className="group col-span-1 row-span-2 md:col-span-1 md:row-span-2 relative overflow-hidden rounded-xl border border-[#00a997]/20 bg-background/50 transition-transform duration-300 hover:-translate-y-1">
            <GalleryImg img={images[1]} />
          </figure>
          <figure className="group col-span-1 row-span-2 md:col-span-1 md:row-span-2 relative overflow-hidden rounded-xl border border-[#00a997]/20 bg-background/50 transition-transform duration-300 hover:-translate-y-1">
            <GalleryImg img={images[2]} />
          </figure>
          {/* Last 3 images, regular spans so last row always full */}
          <figure className="group col-span-1 row-span-1 md:col-span-1 md:row-span-1 relative overflow-hidden rounded-xl border border-[#00a997]/20 bg-background/50 transition-transform duration-300 hover:-translate-y-1">
            <GalleryImg img={images[3]} />
          </figure>
          <figure className="group col-span-1 row-span-1 md:col-span-1 md:row-span-1 relative overflow-hidden rounded-xl border border-[#00a997]/20 bg-background/50 transition-transform duration-300 hover:-translate-y-1">
            <GalleryImg img={images[4]} />
          </figure>
          <figure className="group col-span-2 row-span-1 md:col-span-2 md:row-span-1 relative overflow-hidden rounded-xl border border-[#00a997]/20 bg-background/50 transition-transform duration-300 hover:-translate-y-1">
            <GalleryImg img={images[5]} />
          </figure>
        </div>
      </div>
    </section>
  );
}

function GalleryImg({ img }: { img: GalleryImage }) {
  return (
    <div className="absolute inset-0">
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 25vw"
        className="object-cover transition-transform duration-300 group-hover:rotate-1 group-hover:scale-105 group-hover:shadow-2xl group-hover:drop-shadow-[0_6px_32px_rgba(0,169,151,0.35)]"
        draggable={false}
      />
    </div>
  );
}
