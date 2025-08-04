"use client";


import { useState } from 'react';
import SideMenu from '../../components/SM';

const partners = [
  {
    img: '/img/sli.png',
    alt: 'Partner 1',
    name: 'MiningTech Solutions',
    desc: 'Provider of advanced mining equipment and digital solutions for efficient and safe operations.',
    button: 'En savoir plus',
    bg: 'from-yellow-50 via-white to-yellow-100',
    border: 'border-yellow-300',
    shadow: 'shadow-yellow-200',
    text: 'text-yellow-700',
    textHover: 'group-hover:text-yellow-600',
    btn: 'bg-yellow-400 hover:bg-yellow-500',
    borderImg: 'border-yellow-200 group-hover:border-yellow-400',
  },
  {
    img: '/img/evd.png',
    alt: 'Partner 2',
    name: 'WestAfrica Logistics',
    desc: 'Specialist in logistics and transport for mining projects throughout the region.',
    button: 'En savoir plus',
    bg: 'from-blue-50 via-white to-blue-100',
    border: 'border-blue-300',
    shadow: 'shadow-blue-200',
    text: 'text-blue-700',
    textHover: 'group-hover:text-blue-600',
    btn: 'bg-blue-400 hover:bg-blue-500',
    borderImg: 'border-blue-200 group-hover:border-blue-400',
  },
  {
    img: '/img/product.jpg',
    alt: 'Partner 3',
    name: 'EcoMining Group',
    desc: 'Leader in sustainable mining practices and environmental consulting for the extractive industry.',
    button: 'En savoir plus',
    bg: 'from-green-50 via-white to-green-100',
    border: 'border-green-300',
    shadow: 'shadow-green-200',
    text: 'text-green-700',
    textHover: 'group-hover:text-green-600',
    btn: 'bg-green-400 hover:bg-green-500',
    borderImg: 'border-green-200 group-hover:border-green-400',
  },
  {
    img: '/img/sites.jpg',
    alt: 'Partner 4',
    name: 'Burkina Engineering',
    desc: 'Engineering and construction partner for infrastructure and mining site development.',
    button: 'En savoir plus',
    bg: 'from-emerald-50 via-white to-emerald-100',
    border: 'border-emerald-300',
    shadow: 'shadow-emerald-200',
    text: 'text-emerald-700',
    textHover: 'group-hover:text-emerald-600',
    btn: 'bg-emerald-400 hover:bg-emerald-500',
    borderImg: 'border-emerald-200 group-hover:border-emerald-400',
  },
  {
    img: '/img/hero.png',
    alt: 'Partner 5',
    name: 'DrillPro Africa',
    desc: 'Expert in drilling equipment and on-site technical support for mining operations.',
    button: 'En savoir plus',
    bg: 'from-orange-50 via-white to-orange-100',
    border: 'border-orange-300',
    shadow: 'shadow-orange-200',
    text: 'text-orange-700',
    textHover: 'group-hover:text-orange-600',
    btn: 'bg-orange-400 hover:bg-orange-500',
    borderImg: 'border-orange-200 group-hover:border-orange-400',
  },
  {
    img: '/img/log.png',
    alt: 'Partner 6',
    name: 'UMG Partner',
    desc: 'Strategic partner for innovation, training, and mining project management in West Africa.',
    button: 'En savoir plus',
    bg: 'from-purple-50 via-white to-purple-100',
    border: 'border-purple-300',
    shadow: 'shadow-purple-200',
    text: 'text-purple-700',
    textHover: 'group-hover:text-purple-600',
    btn: 'bg-purple-400 hover:bg-purple-500',
    borderImg: 'border-purple-200 group-hover:border-purple-400',
  },
];

export default function OurPartnersPage() {
  const [activeMenuItem, setActiveMenuItem] = useState('our-partners');
  return (
    <div className="min-h-screen bg-white">
      {/* Full Screen Hero Image - Responsive Heights */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden flex items-center justify-center">
        <img 
          src="/img/hero.png" 
          alt="Our Partners" 
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Main Content Section - Responsive Container */}
      <div className="container mx-auto sm:mx-7 px-4 py-6 sm:py-10 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
          {/* Side Menu - Reusable Component */}
          <div className="w-full lg:w-1/12 order-2 lg:order-1">
            <div className="lg:sticky lg:top-8">
              <SideMenu activeMenuItem={activeMenuItem} setActiveMenuItem={setActiveMenuItem} />
            </div>
          </div>

          {/* Content Area - Partners Card */}
          <div className="w-full lg:w-10/12 relative order-1 lg:order-2 mt-[-3rem] lg:mt-[-9rem] z-[20]">
            <div className="max-w-full lg:max-w-12xl bg-white p-2 sm:p-0">
              {/* Titre et description */}
              <div className="mb-8 lg:mb-12">
                <h2 className="mb-3 lg:mb-4 font-bold px-2 sm:px-5 py-2 sm:py-5 text-sm sm:text-base">
                  OUR PARTNERS
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-10 mt-1">
                  Trusted Collaborators for Sustainable Success
                </h1>
                <p className="px-2 sm:px-5 text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8">
                  Unified Mining Group is proud to work with a network of reliable partners and suppliers who share our values of quality, safety, and innovation. Discover some of the organizations that help us deliver outstanding results across West Africa.
                </p>
              </div>

              {/* Grille des partenaires optimisée */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                {partners.map((p, idx) => (
                  <div
                    key={p.name}
                    className={`relative group bg-gradient-to-br ${p.bg} border-2 ${p.border} rounded-3xl shadow-2xl p-6 flex flex-col items-center transition-transform duration-300 hover:scale-105 hover:${p.shadow} cursor-pointer`}
                  >
                    <div className={`w-28 h-28 rounded-full bg-white flex items-center justify-center mb-4 border-4 ${p.borderImg} transition-all overflow-hidden`}>
                      <img src={p.img} alt={p.alt} className="w-full h-full object-cover rounded-full" />
                    </div>
                    <h3 className={`text-2xl font-extrabold ${p.text} mb-1 text-center ${p.textHover} transition`}>{p.name}</h3>
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl p-6 backdrop-blur-sm">
                      <p className="text-gray-700 text-base mb-4 text-center">{p.desc}</p>
                      <button className={`${p.btn} text-white font-bold py-2 px-8 rounded-full shadow-lg transition-all duration-200`}>{p.button}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
