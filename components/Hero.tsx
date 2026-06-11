'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [bokehPositions, setBokehPositions] = useState<Array<{ x: number; y: number; size: number; color: string }>>([])

  useEffect(() => {
    // Generate random bokeh particles
    const particles = Array.from({ length: 6 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 200 + 100,
      color: Math.random() > 0.5 ? 'bokeh-gold' : 'bokeh-purple',
    }))
    setBokehPositions(particles)
  }, [])

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://res.cloudinary.com/dwwqf4p69/video/upload/e5465cc3883911354515249e3b571ba4_nlyd3b.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />

      {/* Bokeh particles */}
      {bokehPositions.map((bokeh, idx) => (
        <div
          key={idx}
          className={`bokeh-particle ${bokeh.color}`}
          style={{
            width: `${bokeh.size}px`,
            height: `${bokeh.size}px`,
            left: `${bokeh.x}%`,
            top: `${bokeh.y}%`,
            animationDelay: `${idx * 0.5}s`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-playfair font-black text-5xl sm:text-6xl lg:text-7xl text-white mb-4 text-balance">
          welcome to ugeez event, We Make Your Moments <span className="text-[#d4a017]">Unforgettable</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#fef3c7] mb-8 max-w-2xl mx-auto text-balance">
          Premium event planning, decoration & rentals across Nigeria
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/#services"
            className="gold-outline-btn px-8 py-4 rounded-lg font-semibold text-base"
          >
            Explore Services
          </Link>
          <Link
            href="/booking"
            className="gold-gradient-btn px-8 py-4 rounded-lg font-semibold text-base"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce text-[#d4a017]">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
