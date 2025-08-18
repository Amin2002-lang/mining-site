"use client";


import { useState } from 'react';


const partners = [
  {
    img: '/img/partners/BE.png',
    alt: 'Partner 1',
    name: 'MiningTech Solutions',
    desc: 'Provider of advanced mining equipment and digital solutions for efficient and safe operations.',
    button: 'En savoir plus',
  },
  {
    img: '/img/partners/Endeavour.png',
    alt: 'Partner 2',
    name: 'WestAfrica Logistics',
    desc: 'Specialist in logistics and transport for mining projects throughout the region.',
    button: 'En savoir plus',
  },
  {
    img: '/img/partners/epiroc.png',
    alt: 'Partner 3',
    name: 'EcoMining Group',
    desc: 'Leader in sustainable mining practices and environmental consulting for the extractive industry.',
    button: 'En savoir plus',
  },
  {
    img: '/img/partners/total.png',
    alt: 'Partner 4',
    name: 'Burkina Engineering',
    desc: 'Engineering and construction partner for infrastructure and mining site development.',
    button: 'En savoir plus',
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

      
          

          {/* Content Area - Partners Card */}
          <div className="flex justify-center items-center w-full px-4 py-6 sm:py-10 lg:py-24 mt-[-1rem] lg:mt-[-2rem] z-[20]">
            <div className="w-full max-w-5xl mt-[-3rem] lg:mt-[-6rem] z-[20]">
              {/* Titre et description */}
            <div className="bg-white rounded-lg ">
            <div className="p-6 sm:p-8 lg:p-12"></div>
              <div className="mb-12">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  OUR PARTNERS
                </h2>
             
                  <p className="text-base sm:text-lg text-gray-700">
                  Unified Mining Group is proud to work with a network of reliable partners and suppliers who share our values of quality, safety, and innovation. Discover some of the organizations that help us deliver outstanding results across West Africa.
                </p>
              </div>

              {/* Grille des partenaires optimisée */}
              <div className="relative w-full">
                <style>{`
                  @keyframes scroll-x {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                  }
                `}</style>
                <div
                  className="flex gap-8 py-4 snap-x snap-mandatory"
                  style={{
                    width: 'max-content',
                    animation: 'scroll-x 30s linear infinite',
                  }}
                >
                    {/* Affichage simple de la liste des partenaires sans duplication */}
                    {partners.map((p, idx) => {
                      const offset = idx % 2 === 0 ? '-mt-4' : 'mt-8';
                      const extraSpace = idx === 0 ? 'mr-10' : '';
                      return (
                        <div
                          key={p.name + idx}
                          className={`snap-start relative group bg-white border border-gray-200 rounded-3xl shadow-lg flex flex-col items-center transition-transform duration-300 hover:scale-105 cursor-pointer min-w-[260px] h-[400px] p-6 ${offset} ${extraSpace}`}
                        >
                          <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center mb-4 border-4 border-gray-200 transition-all overflow-hidden">
                            <img src={p.img} alt={p.alt} className="w-full h-full object-cover rounded-full" />
                          </div>
                          <h3 className="text-2xl font-extrabold text-gray-800 mb-1 text-center transition">{p.name}</h3>
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl p-6 backdrop-blur-sm">
                            <p className="text-gray-700 text-base mb-4 text-center">{p.desc}</p>
                            <button className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-8 rounded-full shadow-lg transition-all duration-200">{p.button}</button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
              </div>
              </div>
            </div>
          
        
      </div>
   
  );
}
