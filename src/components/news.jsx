'use client'

import React, { useEffect, useRef, useState } from 'react'

const newsData = [
  {
    title: 'New Mining Project Launched',
    date: '2024-06-01',
    description: 'Unified Mining Group launches a new mining project in Burkina Faso, aiming for sustainable and efficient extraction.',
    link: '/news/project-launched'
  },
  {
    title: 'UMG Receives Safety Award',
    date: '2024-05-15',
    description: 'UMG has been recognized for outstanding safety practices in the mining industry, setting new standards for the region.',
    link: '/news/safety-award'
  },
  {
    title: 'Expansion in West Africa',
    date: '2024-04-28',
    description: 'UMG expands its operations to new sites across West Africa, bringing innovation and expertise to more communities.',
    link: '/news/expansion'
  },
  {
    title: 'Innovation in Mining Technology',
    date: '2024-04-10',
    description: 'UMG introduces cutting-edge technology to improve efficiency and reduce environmental impact in mining operations.',
    link: '/news/innovation'
  },
 
]

export default function News() {
  const scrollRef = useRef(null)
  const [isScrolling, setIsScrolling] = useState(true)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer || !isScrolling) return

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 1
      }
    }

    const interval = setInterval(scroll, 30)
    return () => clearInterval(interval)
  }, [isScrolling])

  const handleMouseEnter = () => setIsScrolling(false)
  const handleMouseLeave = () => setIsScrolling(true)

  return (
    <section className="my-8 sm:my-12 lg:my-16 px-4 sm:px-6 lg:px-8">
      {/* Barre dégradée */}
      <div
        className="w-full py-3 sm:py-4 px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 rounded"
        style={{
          background: 'linear-gradient(90deg, #f59e42 0%, #fbbf24 50%, #f59e42 100%)',
          color: '#fff',
          fontWeight: 700,
          fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
          letterSpacing: '0.05em'
        }}
      >
        News
      </div>

      {/* Carrousel de textes défilants */}
      <div className="relative">
        <div 
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitScrollbar: { display: 'none' }
          }}
        >
          <div className="flex gap-4 sm:gap-6 lg:gap-8 pb-4" style={{ width: 'max-content' }}>
            {/* Dupliquer les éléments pour un défilement continu */}
            {[...newsData, ...newsData].map((item, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-64 sm:w-72 lg:w-80 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col justify-between"
                style={{ minWidth: '16rem' }}
              >
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col items-start h-full">
                  <h3 className="font-heading-primary text-base sm:text-lg font-bold mb-2 text-gray-900 line-clamp-2">
                    {item.title}
                  </h3>
                  <span className="text-xs sm:text-sm text-gray-500 mb-3">{item.date}</span>
                  <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 flex-grow line-clamp-3">
                    {item.description}
                  </p>
                  <a
                    href={item.link}
                    className="mt-auto w-full sm:w-auto text-center border border-black text-black px-3 sm:px-4 py-2 rounded font-button font-semibold bg-transparent hover:bg-black hover:text-white transition-colors duration-200 text-sm sm:text-base"
                  >
                    En savoir plus
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Indicateurs de défilement (optionnel) */}
        <div className="flex justify-center mt-4 space-x-2">
          {newsData.map((_, idx) => (
            <div 
              key={idx}
              className="w-2 h-2 rounded-full bg-gray-300 animate-pulse"
              style={{ animationDelay: `${idx * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}