'use client'

import React, { useState } from 'react'

const imageData = [
  {
    src: "/img/devv.png",
    alt: "Mining Equipment 1",
    label: "Our Service",
    link: "/services"
  },
  {
    src: "/img/devvi.png",
    alt: "Mining Equipment 2",
    label: "Our Project",
    link: "/projects"
  },
  {
    src: "/img/hero.png",
    alt: "Mining Equipment 3",
    label: "Ask for Quote",
    link: "/contact"
  }
]

export default function UMGSupportBanner() {
  // Play/pause state for each image (for demo, not controlling real video)
  const [playing, setPlaying] = useState([false, false, false])

  const togglePlay = idx => {
    setPlaying(prev => prev.map((v, i) => i === idx ? !v : v))
  }

  return (
    <>
      <section className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 my-8 sm:my-8 lg:my-15">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start lg:items-center">
          <div className="order-1 lg:order-1">
            <h1 className="text-xl sm:text-2xl lg:text-5xl font-heading-primary font-bold mb-3 sm:mb-4 leading-tight">
              Unified Mining Group: Your Trusted Mining Partner
              We offer some machinery for mining projects !
            </h1>
          </div>
          <div className="order-2 lg:order-2">
            <p className=" text-xl sm:text-2xl lg:text-xl font-body-primary text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
              You need any support for surface mining operations ?
              Any need in mining equipments ? We can provide what you need.

              UMG is lending a part of its mining fleet, with or without experts to support you.
              Just contact-us and get access to the best pieces of equipments
              you can possibly find for all your surface mining projects,
              to rent out our machines and get great support with our experts !
            </p>
            <a
              href="/about"
              className="border border-black text-black px-4 sm:px-5 py-2 sm:py-2.5 rounded font-button font-semibold bg-transparent hover:bg-black hover:text-white transition-colors duration-200 text-sm sm:text-base inline-block text-center"
            >
              Learn more
            </a>
          </div>
        </div>
      </section>



      {/* Nouvelle section pour les images */}
      <section className="max-w-8xl xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 my-8 sm:my-10 lg:my-25">
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 sm:items-center sm:justify-items-center">
          {imageData.map((img, idx) => (
            <a
              key={img.alt}
              href={img.link}
              className="relative w-full h-48 sm:h-56 md:h-64 lg:h-67 rounded overflow-hidden group block"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover rounded transition-transform duration-300 group-hover:scale-105"
              />
              {/* Overlay for text and play/pause button */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/50 to-transparent">
                <div className="flex items-end justify-between w-full p-3 sm:p-4">
                  <span className="text-white font-heading-primary text-sm sm:text-base font-bold drop-shadow-lg">
                    {img.label}
                  </span>
                  <div className="bg-white/80 hover:bg-white text-black rounded-full p-1 sm:p-1.5 shadow transition ml-2 flex-shrink-0">
                    {playing[idx] ? (
                      // Pause icon
                      <svg width="16" height="16" className="sm:w-4 sm:h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24">
                        <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/>
                        <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/>
                      </svg>
                    ) : (
                      // Play icon
                      <svg width="16" height="16" className="sm:w-4 sm:h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24">
                        <polygon points="7,5 21,12 7,19" fill="currentColor"/>
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}