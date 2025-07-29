"use client";

import { useState } from 'react';
import SideMenu from '../../../components/SideMenu';

const OurGoalPage = () => {
  const [activeMenuItem, setActiveMenuItem] = useState('our-goal');
 

  return (
    <div className="min-h-screen bg-white">
      {/* Full Screen Hero Image - Responsive Heights */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full overflow-hidden flex items-center justify-center">
        <img 
          src="/img/locate.png" 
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
                  OUR GOALS
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-15 mt-1">
                  Our Vision for Excellence and Impact
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8 px-2 sm:px-0">
                  At Unified Mining Group, our goals drive us to deliver outstanding results for our clients, our people, and the communities we serve. We are committed to continuous improvement, innovation, and sustainable growth in all our operations.
                </p>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8 px-2 sm:px-0">
                  Our vision is to be a leader in responsible mining, setting benchmarks for safety, quality, and positive impact across West Africa and beyond.
                </p>
              </div>

              {/* Second Text Block - Goals as Cards */}
              <div className="mb-8 lg:mb-12 px-2 sm:px-0">
                <p className="text-base sm:text-lg lg:text-xl text-gray-800 font-medium italic mb-6 lg:mb-8">
                  Our core goals include:
                </p>
                <div className="grid grid-cols-2 gap-8">
                  {/* Card 1 */}
                  <div className="relative bg-white border border-yellow-200 rounded-xl shadow-lg p-6 flex flex-col sm:flex-row items-center gap-4 hover:shadow-2xl transition-shadow">
                    <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100">
                      <span className="text-yellow-500 text-3xl">🏆</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-1 w-16 bg-yellow-400 rounded mb-3"></div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Operational Excellence</h3>
                      <p className="text-gray-700 text-base sm:text-lg">To achieve the highest standards in safety, efficiency, and quality across all our projects and services.</p>
                    </div>
                  </div>
                  {/* Card 2 */}
                  <div className="relative bg-white border border-blue-200 rounded-xl shadow-lg p-6 flex flex-col sm:flex-row items-center gap-4 hover:shadow-2xl transition-shadow">
                    <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-blue-100">
                      <span className="text-blue-500 text-3xl">💡</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-1 w-16 bg-blue-400 rounded mb-3"></div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Innovation & Growth</h3>
                      <p className="text-gray-700 text-base sm:text-lg">To foster a culture of innovation and embrace new technologies for sustainable growth and competitive advantage.</p>
                    </div>
                  </div>
                  {/* Card 3 */}
                  <div className="relative bg-white border border-green-200 rounded-xl shadow-lg p-6 flex flex-col sm:flex-row items-center gap-4 hover:shadow-2xl transition-shadow">
                    <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
                      <span className="text-green-500 text-3xl">🤝</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-1 w-16 bg-green-400 rounded mb-3"></div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Community Impact</h3>
                      <p className="text-gray-700 text-base sm:text-lg">To create lasting value for local communities through job creation, skills development, and social investment.</p>
                    </div>
                  </div>
                  {/* Card 4 */}
                  <div className="relative bg-white border border-emerald-200 rounded-xl shadow-lg p-6 flex flex-col sm:flex-row items-center gap-4 hover:shadow-2xl transition-shadow">
                    <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100">
                      <span className="text-emerald-500 text-3xl">🌱</span>
                    </div>
                    <div className="flex-1">
                      <div className="h-1 w-16 bg-emerald-400 rounded mb-3"></div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Environmental Stewardship</h3>
                      <p className="text-gray-700 text-base sm:text-lg">To minimize our environmental footprint and promote responsible resource management in all our activities.</p>
                    </div>
                  </div>
                </div>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mt-8">
                  These goals inspire us to push boundaries, exceed expectations, and build a better future for all our stakeholders.
                </p>
              </div>

              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurGoalPage;