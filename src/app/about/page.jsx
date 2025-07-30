"use client";

import { useState } from 'react';
import SideMenu from '../../components/SideMenu';

const OurCompanyPage = () => {
  const [activeMenuItem, setActiveMenuItem] = useState('our-company');
  // Play/pause state for each image (for demo, not controlling real video)
  const [playing, setPlaying] = useState([false, false]);
  const togglePlay = idx => {
    setPlaying(prev => prev.map((v, i) => i === idx ? !v : v));
  };

  // Partners data - vous pouvez remplacer ces logos par les vrais
  const partners = [
    { name: "Newmont", logo: "/img/1.png" },
    { name: "Barrick", logo: "/img/2.png" },
    { name: "AngloGold", logo: "/img/ag.png" },
    { name: "Endeavour", logo: "/img/ag1.png" },
    { name: "SEMAFO", logo: "/img/dep.png" },
    { name: "Resolute", logo: "/img/devv.png" },
    { name: "Teranga", logo: "/img/evd.png" },
    { name: "IAMGOLD", logo: "/img/sli.png" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Full Screen Hero Image - Responsive Heights */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden flex items-center justify-center">
        <img 
          src="/img/dep.png" 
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

          {/* Content Area - Overlapping Card */}
           <div className="w-full lg:w-10/12 relative order-1 lg:order-2 mt-[-3rem] lg:mt-[-9rem] z-[20]">
            <div className="max-w-full lg:max-w-12xl bg-white p-2 sm:p-0">
              
              {/* First Text Block */}
              <div className="mb-8 lg:mb-12">
                <h2 className="mb-3 lg:mb-4 font-bold px-2 sm:px-5 py-2 sm:py-5 text-sm sm:text-base">
                  OUR COMPANY
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-15 mt-1">
                  Greatest partner you'll find in West-Africa
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8 px-2 sm:px-0">
                  Unified Mining Group is trusted company that offers top-notch surface mining and exploration drilling services from Burkina Faso throughout West Africa.
                </p>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8 px-2 sm:px-0">
                  As a leading contractor specialized in surface mining and drilling exploration, our company is committed to delivering high-quality, efficient, and safe drilling and grade control solutions to meet the needs of our clients in the mining industry. With years of experience and a focus on innovation, we ensure the success of your project from exploration to extraction.
                </p>
              </div>

              {/* Second Text Block */}
              <div className="mb-8 lg:mb-12 px-2 sm:px-0">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 sm:p-6 mb-6 lg:mb-8">
                  <p className="text-base sm:text-lg lg:text-xl text-gray-800 font-medium italic">
                    Specialized but not limited! Our company also provide other great services.
                  </p>
                </div>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                  We are also enthousiast to contract for other mining related services Load & Haul , Drill and Blast, Equipment Rental, Tailings Dums construction, Exploration & Grade control drilling and technical assistance throughout West Africa when given the opportunity. Unified Mining Group (UMG) welcomes the opportunity to provide a submission for the provision of the pre-split and production drilling services.
                </p>
              </div>

              {/* Divider Line - Exactement comme l'original */}
              <div className="flex items-center my-12 lg:my-16">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                <div className="px-4 lg:px-6">
                  <div className="w-2 h-2 lg:w-3 lg:h-3 bg-yellow-400 rounded-full"></div>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              </div>

              {/* Two Images Section - Simple Images with Play/Pause Button */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12 px-2 sm:px-0">
                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                    <img 
                      src="/img/drill.png" 
                      alt="Mining Operations" 
                      className="w-full h-64 sm:h-72 lg:h-80 object-cover"
                    />
                  </div>
                  <div className="mt-3 lg:mt-4">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 lg:mb-2">
                      Mining Operations
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      Large-scale mining operations across Africa
                    </p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="aspect-w-4 aspect-h-3 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                    <img 
                      src="/img/ag1.png" 
                      alt="Drilling Services" 
                      className="w-full h-64 sm:h-72 lg:h-80 object-cover"
                    />
                  </div>
                  <div className="mt-3 lg:mt-4">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 lg:mb-2">
                      Drilling Services
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      Advanced exploration and production drilling
                    </p>
                  </div>
                </div>
              </div>

              {/* Partners Section */}
              <div className="mb-8 lg:mb-12 px-2 sm:px-0">
                <div className="text-center mb-8 lg:mb-12">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Our Trusted Partners
                  </h2>
                  <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto">
                    We collaborate with leading mining companies across West Africa to deliver exceptional results and sustainable solutions.
                  </p>
                </div>

                {/* Partners Carousel */}
                <div className="relative overflow-hidden bg-gray-50 rounded-xl py-8 lg:py-12">
                  <div className="flex animate-scroll">
                    {/* First set of partners */}
                    {partners.map((partner, index) => (
                      <div key={`first-${index}`} className="flex-shrink-0 mx-6 lg:mx-8">
                        <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 w-32 h-20 lg:w-40 lg:h-24 flex items-center justify-center">
                          <img 
                            src={partner.logo} 
                            alt={`${partner.name} logo`}
                            className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                            onError={(e) => {
                              // Fallback to text if image doesn't load
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'block';
                            }}
                          />
                          <span className="text-sm lg:text-base font-semibold text-gray-700 hidden">
                            {partner.name}
                          </span>
                        </div>
                      </div>
                    ))}
                    {/* Duplicate set for seamless loop */}
                    {partners.map((partner, index) => (
                      <div key={`second-${index}`} className="flex-shrink-0 mx-6 lg:mx-8">
                        <div className="bg-white rounded-lg p-4 lg:p-6 shadow-sm hover:shadow-md transition-shadow duration-300 w-32 h-20 lg:w-40 lg:h-24 flex items-center justify-center">
                          <img 
                            src={partner.logo} 
                            alt={`${partner.name} logo`}
                            className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'block';
                            }}
                          />
                          <span className="text-sm lg:text-base font-semibold text-gray-700 hidden">
                            {partner.name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partnership Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-8 lg:mt-12">
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-yellow-600 mb-2">15+</div>
                    <p className="text-gray-700">Active Partnerships</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-yellow-600 mb-2">8</div>
                    <p className="text-gray-700">Countries Served</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-yellow-600 mb-2">50+</div>
                    <p className="text-gray-700">Successful Projects</p>
                  </div>
                </div>
              </div>

              {/* Final Text Block */}
              {/* Perenti Section */}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default OurCompanyPage;