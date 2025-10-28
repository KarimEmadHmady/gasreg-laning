"use client"
import Image from "next/image"
import React, { useEffect, useRef, useState } from "react"

export default function AboutSection() {
  const headingRef = useRef<HTMLDivElement | null>(null)
  const textBoxRef = useRef<HTMLDivElement | null>(null)
  const rectImgRef = useRef<HTMLDivElement | null>(null)
  const squareImgRef = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState({ heading: false, text: false, rect: false, square: false })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const id = (entry.target as HTMLElement).dataset.animId as keyof typeof visible
          if (id && !visible[id]) {
            setVisible((v) => ({ ...v, [id]: true }))
          }
        })
      },
      { threshold: 0.15 }
    )
    const targets: Array<[HTMLElement | null, keyof typeof visible]> = [
      [headingRef.current, "heading"],
      [textBoxRef.current, "text"],
      [rectImgRef.current, "rect"],
      [squareImgRef.current, "square"],
    ]
    targets.forEach(([el]) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return (
    <section className="py-16 px-4 md:py-24 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Content Side */}
          <div className="space-y-6 h-full flex flex-col justify-center items-center max-w-[100%] mx-auto">
            <div
              ref={headingRef}
              data-anim-id="heading"
              className={`border-l-4 border-[#00a997] pl-6 transition-all duration-700 ease-out will-change-transform ${
                visible.heading ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <h2 className="sm:text-3xl  md:text-2xl font-bold text-foreground leading-tight text-balance">
                Egypt, Emirate of Fujairah Sign Three Deals for Petroleum Trade, Expand El Hamra Port
              </h2>
            </div>

            <div
              ref={textBoxRef}
              data-anim-id="text"
              className={`p-6 space-y-4 border border-slate-200/50 dark:border-slate-800/50 transition-all duration-700 ease-out will-change-transform ${
                visible.text ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <p className="text-base text-foreground/80 leading-relaxed text-pretty">
                We are thrilled to invite you to EGYPES 2025, taking place from February 17–19 at the Egypt
                International Exhibition Center, Cairo.
              </p>

              <p className="text-base text-foreground/80 leading-relaxed text-pretty">
                Visit us at{" "}
                <span className="font-semibold text-[#00a997]">Hall-3, Booth No. G50</span>, where our
                expert team will be ready to share industry insights and explore new opportunities for collaboration in
                the energy sector.
              </p>
            </div>
          </div>

          {/* Images Side */}
          <div className="space-y-6 flex flex-col items-center h-full justify-center">
                        {/* Square Image (visible on all screens, responsive size) */}
            <div
              ref={squareImgRef}
              data-anim-id="square"
              className={`rounded-lg overflow-hidden aspect-square w-[140px] sm:w-[160px] md:w-[180px] mx-auto transition-all duration-700 ease-out will-change-transform ${
                visible.square ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <Image
                src="https://gasreg.org/wp-content/uploads/2025/02/QR_Code_1739287492.png"
                alt="EGYPES 2025 Exhibition"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Rectangular Image */}
            <div
              ref={rectImgRef}
              data-anim-id="rect"
              className={`rounded-lg overflow-hidden aspect-video w-[280px] sm:w-[300px] mx-auto transition-all duration-700 ease-out will-change-transform ${
                visible.rect ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <Image
                src="https://gasreg.org/wp-content/uploads/2025/02/01-EGYPES-2025-1000PX.jpg"
                alt="Egypt and Fujairah Petroleum Trade"
                width={400}
                height={400}
                className="w-full h-full object-contain"
              />
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}
