"use client";

import React, { useRef, useState, useCallback } from "react";

type VideoSectionProps = {
  videoSrc: string;
  posterSrc?: string;
  backgroundImageSrc?: string;
};

export default function VideoSection({ videoSrc, posterSrc, backgroundImageSrc }: VideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlay = useCallback(() => {
    if (videoRef.current) {
      // Show controls when user initiates playback
      videoRef.current.controls = true;
      void videoRef.current.play();
      setHasStarted(true);
    }
  }, []);

  const bgImage = backgroundImageSrc; // Only show background if explicitly provided
  return (
    <section className="relative z-20 ">
      {bgImage ? (
        <div
          className="absolute inset-0 -z-10 bg-fixed bg-center bg-cover"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      ) : null}
      <div className="relative ">
        <div className="mx-auto w-[90%] rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-sm">
          <div className="relative aspect-[16/9]">
            <video
              key={posterSrc || 'no-poster'}
              ref={videoRef}
              className="w-full h-full object-cover"
              src={videoSrc}
              poster={posterSrc}
              playsInline
              preload="none"
            />

            {!hasStarted && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label="تشغيل الفيديو"
                className="group absolute inset-0 grid place-items-center cursor-pointer"
              >
                {/* Ping animation behind the button */}
                <span className="absolute h-20 w-20 rounded-full bg-white/40 animate-ping" />
                {/* Button content */}
                <span className="relative inline-flex items-center justify-center h-20 w-20 rounded-full bg-white/90 text-black shadow-xl ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
                  {/* Play Icon */}
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7-11-7z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


