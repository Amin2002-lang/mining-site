'use client'

import React from 'react'

export  default function UMGSupportBanner() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-heading-primary font-bold mb-4">
            Unified Mining Group: Your Trusted Mining Partner
            We offer some machinery for mining projects !
          </h2>
        </div>
        <div>
          <p className="font-body-primary text-base text-gray-700 mb-4">
        You need any support for surface mining operations ?
        Any need in mining equipments ? We can provide what you need.

        UMG is lending a part of its mining fleet, with or without experts to support you.
        Just contact-us and get access to the best pieces of equipments
        you can possibly find for all your surface mining projects,
        to rent out our machines and get great support with our experts !
          </p>
          <button className="border border-black text-black px-5 py-2 rounded font-button font-semibold bg-transparent hover:bg-black hover:text-white transition-colors duration-200">
            Learn more
          </button>
        </div>
      </div>
    </section>
  )
}
