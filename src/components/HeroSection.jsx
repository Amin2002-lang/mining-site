'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const slides = [
  {
    image: '/img/devv.png',
    title: "Leading Mining Contractor",
    subtitle: "in West Africa",
    description: "Delivering excellence in surface mining, exploration drilling, and grade control operations across Burkina Faso and beyond.",
  },
  {
    image: '/img/devvi.png',
    title: "Safety & Excellence",
    subtitle: "Our Priority",
    description: "Committed to the highest standards of safety, environmental responsibility, and operational efficiency in every project.",
  },
  {
    image: '/img/umg.jpg',
    title: "Innovation Driven",
    subtitle: "Results Focused",
    description: "Leveraging cutting-edge technology and expertise to maximize productivity and deliver exceptional value to our clients.",
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <div className="relative w-full h-screen min-h-[600px] max-h-[900px] overflow-hidden bg-slate-900">
      {/* Background Images with Smooth Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Professional Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/60 to-slate-900/30" />
        </motion.div>
      </AnimatePresence>

      {/* Main Content - Perfectly Responsive */}
      <div className="relative h-full">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-center h-full py-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${current}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-4xl"
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mb-6 sm:mb-8"
                >
                  <span className="inline-block px-4 sm:px-6 py-2 sm:py-3 bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-widest">
                    Unified Mining Group
                  </span>
                </motion.div>

                {/* Main Title - Fully Responsive */}
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight mb-4 sm:mb-6"
                >
                  <span className="block mb-2">{slides[current].title}</span>
                  <span className="block text-amber-500">{slides[current].subtitle}</span>
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 sm:mb-12 max-w-2xl leading-relaxed"
                >
                  {slides[current].description}
                </motion.p>

                {/* CTA Buttons - Responsive */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    href="/whatwedo/service"
                    className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-sm sm:text-base rounded-lg transition-all transform hover:scale-105"
                  >
                    Our Services
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white font-bold text-sm sm:text-base rounded-lg transition-all"
                  >
                    Contact Us
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Arrows - Hidden on Mobile */}
      <button
        onClick={prev}
        className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all z-10"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 lg:w-14 lg:h-14 items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all z-10"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators - Responsive */}
      <div className="absolute bottom-6 sm:bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1 sm:h-1.5 rounded-full transition-all ${idx === current
                ? 'w-8 sm:w-12 bg-amber-500'
                : 'w-8 sm:w-8 bg-white/30 hover:bg-white/50'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Bottom Fade to White */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </div>
  )
}
