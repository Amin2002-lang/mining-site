"use client";

import { useState } from 'react';
import SideMenu from '../../components/SM';

function OurProjectPage() {
  const [activeMenuItem, setActiveMenuItem] = useState('our-Project');
  // Play/pause state for each image (for demo, not controlling real video)
  const [playing, setPlaying] = useState([false, false]);
  const togglePlay = idx => {
    setPlaying(prev => prev.map((v, i) => i === idx ? !v : v));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Full Screen Hero Image - Responsive Heights */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden flex items-center justify-center">
        <img 
          src="/img/devv.png" 
          alt="Our Company" 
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

          {/* Content Area - Team Members in Column, Image Left, Text Right */}
     <div className="w-full lg:w-10/12 relative order-1 lg:order-2 mt-[-3rem] lg:mt-[-9rem] z-[20]">
               
            <div className="max-w-full lg:max-w-12xl bg-white p-2 sm:p-0">
              
              {/* Titre et description */}
              <div className="mb-8 lg:mb-12">
                <h2 className="mb-3 lg:mb-4 font-bold px-2 sm:px-5 py-2 sm:py-5 text-sm sm:text-base">
                  OUR PROJECTS
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-15 mt-1">
                  Discover Our Recent Achievements
                </h1>
                <p className="px-2 sm:px-5 text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8">
                  Unified Mining Group is proud to present a selection of our most significant projects, showcasing our expertise in mining, drilling, and sustainable development across West Africa. Explore our work and see how we deliver value and innovation for our clients and communities.
                </p>
              </div>

              {/* Liste des projets */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Projet 1 */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex flex-col items-center">
                  <img src="/img/sites.jpg" alt="Project 1" className="w-full h-56 object-cover rounded-lg mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Gold Mine Expansion</h3>
                  <p className="text-gray-700 text-base mb-4 text-center">Major expansion of an open-pit gold mine, including grade control drilling, blasting, and haulage operations in Burkina Faso.</p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded-full transition">En savoir plus</button>
                </div>
                {/* Projet 2 */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex flex-col items-center">
                  <img src="/img/product.jpg" alt="Project 2" className="w-full h-56 object-cover rounded-lg mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Exploration Drilling Campaign</h3>
                  <p className="text-gray-700 text-base mb-4 text-center">Comprehensive drilling campaign for mineral exploration, using advanced techniques to maximize resource discovery and minimize impact.</p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded-full transition">En savoir plus</button>
                </div>
                {/* Projet 3 */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex flex-col items-center">
                  <img src="/img/evd.png" alt="Project 3" className="w-full h-56 object-cover rounded-lg mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Community Water Initiative</h3>
                  <p className="text-gray-700 text-base mb-4 text-center">Development of sustainable water supply systems for local communities near mining sites, improving quality of life and health.</p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded-full transition">En savoir plus</button>
                </div>
                {/* Projet 4 */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex flex-col items-center">
                  <img src="/img/sli.png" alt="Project 4" className="w-full h-56 object-cover rounded-lg mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Eco-Friendly Tailings Management</h3>
                  <p className="text-gray-700 text-base mb-4 text-center">Implementation of innovative tailings storage and management solutions to ensure environmental protection and regulatory compliance.</p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded-full transition">En savoir plus</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurProjectPage;