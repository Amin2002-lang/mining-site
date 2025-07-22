'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'


const slides = [
  {
    image: '/img/evd.png',
    title: 'Know we’ll deliver every day',
    boxes: [
      { heading: 'OUR SERVICE OFFERING', text: 'DRILL & BLAST, GRADE CONTROL ...' },
      { heading: 'OUR COMPANY', text: ' An incredibly efficient hand in work!' },
      { heading: 'OUR PEOPLE', text: 'Efficient work gives big results !' },
    ],
  },
  {
    image: '/img/hero.png',
    title: 'Mining with excellence',
    boxes: [
      { heading: 'SAFETY FIRST', text: 'Protecting people and the planet' },
      { heading: 'TECHNOLOGY', text: 'Innovating to reduce cost' },
      { heading: 'GROWTH', text: 'Empowering local talent' },
    ],
  },
  {
    image: '/img/devv.png',
    title: 'Together, we move forward',
    boxes: [
      { heading: 'SUSTAINABILITY', text: 'Responsible mining operations' },
      { heading: 'COMMUNITY', text: 'Working closely with local communities' },
      { heading: 'IMPACT', text: 'Driving long-term change' },
    ],
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const slide = slides[current]

  return (
<div className="relative w-full min-h-screen overflow-hidden">

      <Image
        src={slide.image}
        alt="Background"
        fill
        priority
        className="object-cover brightness-75 transition-all duration-700"
      />

      {/* Overlay text */}
      <div
        className="absolute inset-0 flex flex-col justify-center px-6 md:px-20"
        style={{ color: 'var(--color-text-light)' }}
      >
        <h1 className="text-5xl md:text-7xl font-heading-primary font-extrabold max-w-3xl leading-tight mb-1">
          {slide.title}
        </h1>

        <div className="animated-bar w-30 h-2 mb-25"></div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {slide.boxes.map((box, index) => (
            <div
              key={index}
              className="p-5 shadow-lg transition-all duration-300 h-40 rounded-sm font-body-primary"
              style={{
                backgroundColor: 'var(--color-highlight)',
                color: 'var(--color-text-light)',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-highlight-hover)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-highlight)'
              }}
            >
              <p className="text-sm font-heading-secondary uppercase mb-9 font-bold">
                {box.heading}
              </p>
              <p className="text-lg font-heading-primary leading-tight font-extrabold max-w-3xl ">{box.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

}


