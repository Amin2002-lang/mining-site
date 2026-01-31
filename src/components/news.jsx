'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const projects = [
  {
    title: "Gold Mine Expansion Project",
    location: "Burkina Faso",
    description: "Successful completion of exploration drilling for major gold mine expansion, identifying significant mineral reserves.",
    image: "/img/drill.png",
    date: "2024"
  },
  {
    title: "Grade Control Excellence",
    location: "West Africa",
    description: "Implemented advanced grade control systems resulting in 25% improvement in ore recovery rates.",
    image: "/img/ag1.png",
    date: "2024"
  },
  {
    title: "Sustainable Mining Initiative",
    location: "Regional",
    description: "Leading environmental compliance and rehabilitation programs across multiple mining sites.",
    image: "/img/fde.png",
    date: "2024"
  }
]

export default function News() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-widest mb-4">
            Recent Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Latest Achievements
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
            Discover our recent successes in mining operations across West Africa
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Image */}
              <div className="relative h-48 sm:h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />

                {/* Date Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-amber-500 text-slate-900 font-bold text-xs rounded-full">
                    {project.date}
                  </span>
                </div>

                {/* Location */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-amber-500 font-semibold text-sm">
                    {project.location}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base rounded-lg transition-all"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
