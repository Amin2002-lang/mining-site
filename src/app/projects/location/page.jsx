"use client";

import { useState } from 'react';
import SideMenu from '../../../components/SM';

export default function LocationPage() {
  const [activeMenuItem, setActiveMenuItem] = useState('our-Location');
  return (
    <div className="min-h-screen bg-white">
      {/* Full Screen Hero Image - Responsive Heights */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden flex items-center justify-center">
        <img 
          src="/img/locate.png" 
          alt="Our Location" 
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

          {/* Content Area - Location Card */}
          <div className="w-full lg:w-10/12 relative order-1 lg:order-2 mt-[-3rem] lg:mt-[-9rem] z-[20]">
            <div className="max-w-full lg:max-w-12xl bg-white p-2 sm:p-0">
              {/* Titre et description */}
              <div className="mb-8 lg:mb-12">
                <h2 className="mb-3 lg:mb-4 font-bold px-2 sm:px-5 py-2 sm:py-5 text-sm sm:text-base">
                  OUR LOCATION
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-10 mt-1">
                  Find Us in Ouagadougou, Burkina Faso
                </h1>
                <p className="px-2 sm:px-5 text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8">
                  Unified Mining Group headquarters is located in the heart of Ouagadougou. Here you can find our main office, meet our team, and discover how we support mining and development projects across West Africa.
                </p>
              </div>

              {/* Carte de localisation */}
              <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
                <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-4 flex flex-col items-center">
                  <div className="w-full h-100 rounded-lg overflow-hidden mb-4">
                    <iframe
                      title="UMG Location Map"
                      src="https://www.google.com/maps?q=Ouagadougou,+Burkina+Faso&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Head Office</h3>
                  <p className="text-gray-700 text-base mb-2 text-center">Avenue de l’Indépendance, Ouagadougou, Burkina Faso</p>
                  <p className="text-gray-700 text-base mb-2 text-center">Téléphone : <span className="font-semibold">+226 55 99 00 00</span></p>
                  <p className="text-gray-700 text-base mb-4 text-center">Email : <span className="font-semibold">info@umg.bf</span></p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-2 px-6 rounded-full transition">Nous contacter</button>
                </div>
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
