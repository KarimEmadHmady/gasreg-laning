"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button/Button"

export function WhyChooseUsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side - Image */}
        <div className="relative h-96 lg:h-screen overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
          <img src="/industrial-factory-night-lights.jpg" alt="Industrial facility" className="w-full h-full object-cover" />
          {/* Overlay gradient for better text readability on mobile */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent lg:hidden" />
        </div>

        {/* Right Side - Content */}
        <div className="flex flex-col justify-center px-6 py-12 lg:px-12 lg:py-0 bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700">
          <div className="max-w-xl">
            {/* Subtitle */}
            <div className="mb-4 flex items-center gap-2">
              <div className="h-1 w-8 bg-white/60 rounded-full" />
              <span className="text-sm font-semibold tracking-widest text-white/80 uppercase">Why Choose Us?</span>
            </div>

            {/* Main Heading */}
            <h2 className="mb-6 text-4xl lg:text-5xl font-bold text-white leading-tight">
              Focus On Getting Our Jobs Done
            </h2>

            {/* Description */}
            <p className="mb-8 text-base lg:text-lg text-white/90 leading-relaxed">
              We are committed to delivering excellence in every project. Our team ensures competitive, transparent, and
              fair practices that protect your interests and drive sustainable growth in your sector.
            </p>

            {/* Key Points */}
            <div className="mb-10 space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-white/80 flex-shrink-0" />
                <p className="text-white/85">Professional expertise and dedicated support</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-white/80 flex-shrink-0" />
                <p className="text-white/85">Transparent communication and fair pricing</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-white/80 flex-shrink-0" />
                <p className="text-white/85">Proven track record of success</p>
              </div>
            </div>

            {/* CTA Button */}
            {/* <Button
              className="group w-full sm:w-auto bg-white text-teal-700 hover:bg-white/90 font-semibold px-8 py-6 text-base rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              onClick={() => console.log("See more clicked")}
            >
              See More
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button> */}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
    </section>
  )
}
