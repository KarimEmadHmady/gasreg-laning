"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  label: string;
  value: number;
  icon: 'users' | 'engineer' | 'cert';
};

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px", ...(options || {}) }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView } as const;
}

function AnimatedNumber({ to, start = 0, duration = 4500 }: { to: number; start?: number; duration?: number }) {
  const [value, setValue] = useState(start);
  const startedRef = useRef(false);
  const { ref, inView } = useInView<HTMLDivElement>();

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (to - start) * eased);
      setValue(current);
      if (progress < 1) requestAnimationFrame(animate);
    };
    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [inView, start, to, duration]);

  return (
    <div ref={ref} className="tabular-nums">
      {value}
    </div>
  );
}

function StatIcon({ name }: { name: Stat['icon'] }) {
  if (name === 'users') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M16 11c1.657 0 3-1.79 3-4s-1.343-4-3-4-3 1.79-3 4 1.343 4 3 4ZM8 11c1.657 0 3-1.79 3-4S9.657 3 8 3 5 4.79 5 7s1.343 4 3 4Zm8 2c-2.21 0-6 1.105-6 3.333V19h12v-2.667C22 14.105 18.21 13 16 13ZM8 13c-2.485 0-7 1.242-7 3.75V19h7v-2.25c0-.943.39-1.719 1.031-2.344C8.68 13.563 8.34 13 8 13Z"/>
      </svg>
    );
  }
  if (name === 'engineer') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
        <path d="M12 2a3 3 0 0 0-3 3v1H7v3h10V6h-2V5a3 3 0 0 0-3-3Zm-6 9v9h12v-9H6Zm6 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/>
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8">
      <path d="M12 2 2 7l10 5 10-5-10-5Zm0 7L2 4v13l10 5 10-5V4l-10 5Z"/>
    </svg>
  );
}

export default function NumbersSpeaks() {
  const stats: Stat[] = [
    { label: "Employees", value: 150, icon: 'users' },
    { label: "Engineers", value: 100, icon: 'engineer' },
    { label: "Internationally Certified", value: 250, icon: 'cert' },
  ];

  return (
    <section className="relative mt-16 sm:mt-24">

      <div className="mx-auto w-[90%] rounded-2xl overflow-hidden  ">
        <div className="relative px-4 sm:px-8 py-12 sm:py-16 ">
          {/* Floating accents */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-6 left-10 h-16 w-16 rounded-full bg-[#00a997]/20 blur-2xl animate-pulse" />
            <div className="absolute bottom-0 right-10 h-20 w-20 rounded-full bg-[#00a997]/10 blur-2xl animate-[pulse_3s_ease-in-out_infinite]" />
          </div>

          <div className="relative text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Numbers Speaks
            </h2>
            <p className="mt-3 text-foreground/80 max-w-3xl mx-auto">
              Ensuring fair competition and investment in Egypt’s gas market while protecting consumer rights and enhancing service quality.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group relative isolate rounded-xl backdrop-blur-sm  p-8 sm:p-10 overflow-hidden text-center"
                >
                  {/* Background image layer behind numbers */}
                  <div
                    className="absolute inset-0 -z-10 opacity-30 bg-center bg-[length:70%] sm:bg-[length:60%] bg-no-repeat pointer-events-none will-change-transform transform-gpu animate-[spin_30s_linear_infinite] group-hover:[animation-play-state:paused]"
                    style={{ backgroundImage: "url('/snow-fall-12.png')" }}
                  />
                  {/* Accent bar */}
                  <div className="absolute top-0 left-0 h-1 w-0 group-hover:w-full bg-[#00a997] transition-[width] duration-500" />

                  <div className="mx-auto mb-5 inline-flex items-center justify-center h-16 w-16 rounded-full bg-[#00a997]/10 ring-1 ring-[#00a997]/20 text-[#00a997]">
                    <StatIcon name={stat.icon} />
                  </div>

                  <div className="flex items-end justify-center gap-2">
                    <div className="text-6xl sm:text-7xl font-extrabold leading-none drop-shadow text-[#00a997]">
                      <AnimatedNumber to={stat.value} />
                    </div>
                  </div>
                  <div className="mt-3 text-base sm:text-lg font-semibold text-foreground">
                    {stat.label}
                  </div>

                  {/* Subtle float */}
                  <div className="absolute -z-10 inset-0 animate-[float_6s_ease-in-out_infinite]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
      `}</style>
    </section>
  );
}


