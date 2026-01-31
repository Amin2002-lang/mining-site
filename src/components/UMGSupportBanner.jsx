'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const services = [
  {
    title: "Exploration Drilling",
    description: "Advanced drilling services to identify and evaluate mineral deposits with precision.",
    image: "/img/ertg.jpg"
  },
  {
    title: "Production Drilling",
    description: "Optimized drilling solutions for efficient resource extraction and grade control.",
    image: "/img/ertd.jpg"
  },
  {
    title: "Load & Haul",
    description: "Complete transport and material handling solutions with modern fleet.",
    image: "/img/fdf.jpg"
  },
  {
    title: "TSF Construction",
    description: "Tailings storage facilities built to international environmental standards.",
    image: "/img/grt.jpg"
  }
]

const stats = [
  { count: "5+", label: "Years of Excellence" },
  { count: "200+", label: "Successful Projects" },
  { count: "500+", label: "Dedicated Professionals" }
]

export default function UMGSupportBanner() {
  return (
    <div className="bg-white">
      {/* Company Overview */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-widest mb-6">
                About UMG
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight">
                Leading Mining Contractor in West Africa
              </h2>
              <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed">
                Unified Mining Group is a trusted contractor for surface mining and exploration drilling services across Burkina Faso and West Africa. With years of experience and a commitment to excellence, we deliver safe, efficient, and innovative solutions for grade control and drilling operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base rounded-lg transition-all"
                >
                  Learn More About Us
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-bold text-sm sm:text-base rounded-lg transition-all"
                >
                  Get in Touch
                </Link>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-64 sm:h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-2xl"
            >
              <img
                src="/img/drill.png"
                alt="Mining Operations"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-amber-500 mb-3">
                  {stat.count}
                </div>
                <div className="text-base sm:text-lg text-slate-300 font-semibold">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="inline-block px-4 py-2 bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-widest mb-4">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              Comprehensive Mining Solutions
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
              From exploration to production, we provide complete mining services tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/whatwedo/service"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base rounded-lg transition-all"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
