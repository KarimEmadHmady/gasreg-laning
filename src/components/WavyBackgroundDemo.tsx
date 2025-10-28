"use client";
import React from "react";
import Image from 'next/image';
import { WavyBackground } from "./ui/wavy-background";

export function WavyBackgroundDemo() {
    return (
 <section className="w-full flex justify-center items-center  ">
      <WavyBackground>
<footer className="flex flex-col sm:flex-row items-center justify-around w-full px-6 py-4 gap-5">
          {/* Logo & Text */}
          <div className="flex flex-col items-center text-center">
            <Image src="/logo.png" alt="logo" width={100} height={28} />
            <p className="text-sm text-white mt-2">
              © 2025 gasreg —{" "}
              <a
                href="#"
                className="text-white font-medium ml-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                UWD
              </a>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-5 text-white">
            <a href="#" className="hover:text-[#00a997] transition">
              <svg
                fill="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" className="hover:text-[#00a997] transition">
              <svg
                fill="currentColor"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="0"
                className="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="none"
                  d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
                />
                <circle cx="4" cy="4" r="2" stroke="none" />
              </svg>
            </a>
            <a href="#" className="hover:text-[#00a997] transition">
              <svg
                fill="currentColor"
                className="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path d="M23.498 6.186a3.28 3.28 0 00-2.307-2.322C19.99 3.5 12 3.5 12 3.5s-7.99 0-9.191.364A3.28 3.28 0 00.502 6.186C.143 7.39.143 12 .143 12s0 4.61.36 5.814a3.28 3.28 0 002.307 2.322C4.01 20.5 12 20.5 12 20.5s7.99 0 9.191-.364a3.28 3.28 0 002.307-2.322c.359-1.204.359-5.814.359-5.814s0-4.61-.359-5.814zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
              </svg>
            </a>
          </div>
        </footer>
      </WavyBackground>
    </section>
    );
}
