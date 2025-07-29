"use client";

import { useState } from 'react';
import SideMenu from '../../../components/SideMenu';

function OurTeamPage() {
  const [activeMenuItem, setActiveMenuItem] = useState('our-people');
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
              
              {/* Petit titre et grand titre */}
              <div className="mb-8 lg:mb-12">
                <h2 className="mb-3 lg:mb-4 font-bold px-2 sm:px-5 py-2 sm:py-5 text-sm sm:text-base">
                  OUR TEAM
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-15 mt-1">
                  Our management team
                </h1>
              </div>

              {/* Team Member 1 - Photo à gauche, texte à droite */}
              <div className="flex flex-col md:flex-row items-start md:items-center mb-12 lg:mb-16 bg-gray-100 p-4 sm:p-6 rounded-lg lg:rounded-none">
                <div className="w-full md:w-1/3 flex justify-center mb-6 md:mb-0 md:mr-6 lg:md:mr-8">
                  <img 
                    src="/img/1.png" 
                    alt="John Doe" 
                    className="w-48 h-48 sm:w-56 sm:h-56 lg:w-60 lg:h-55 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="w-full md:w-2/3 text-left px-2 sm:px-0">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">
                    SAMUEL PAWENDTAORE KABRE
                  </h2>
                  <h3 className="text-base sm:text-lg font-semibold text-yellow-500 mb-2">
                    OPERATIONS MANAGER
                  </h3>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-2 leading-relaxed">
                    He is the founder of the company and Operations Manager with a demonstrated history of working in the mining and construction industry. He is a seasoned mining engineer with over 7 years extensive training and working experience in drill and blast, logistics and haulage projects. He is an innovator who is enthusiastic.
                  </p>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                    He led, direct, and control the activities of multiple business units and all their ongoing operations within a variety of entities in Burkina Faso and Africa at large so that the organisations achieve their short and long term financial and operating objectives as set by the overall corporate business plan.
                  </p>
                </div>
              </div>

              {/* Divider Line - Exactement comme l'original */}
              <hr className="my-6 sm:my-8 border-yellow-300 h-[15px]" />

              {/* Team Member 2 - Photo à gauche, texte à droite, fond gris */}
              <div className="flex flex-col md:flex-row items-start md:items-center mb-12 lg:mb-16 bg-gray-100 p-4 sm:p-6 rounded-lg lg:rounded-none">
                <div className="w-full md:w-1/3 flex justify-center mb-6 md:mb-0 md:mr-6 lg:md:mr-8">
                  <img 
                    src="/img/2.png" 
                    alt="John Doe" 
                    className="w-48 h-48 sm:w-56 sm:h-56 lg:w-60 lg:h-65 object-cover rounded-lg shadow-lg"
                  />
                </div>
                <div className="w-full md:w-2/3 text-left px-2 sm:px-0">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2">
                    SAMUEL PAWENDTAORE KABRE
                  </h2>
                  <h3 className="text-base sm:text-lg font-semibold text-yellow-500 mb-2">
                    TECHNICAL SERVICES MANAGER
                  </h3>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-700 mb-2 leading-relaxed">
                    Maxwell Benon-ib Kuuzume brings extensive local and expatriate experience in mining operations most especially drill and blast in west Africa and Africa at large, including managing diverse teams, expert technology and logistics, implementing effective strategies and building relationships with stakeholders.
                  </p>
                  <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                    He has demonstrated exceptional leadership in overseeing mining operations in multiple African countries. Maxwell's technical expertise and strategic thinking have been widely recognized in the mining industry, and he continues to inspire and mentor young professionals in the field. Finally, it is a delight to announce that Maxwell is also certified project Management professional (PMP) with sound experience in executing projects across West Africa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurTeamPage;