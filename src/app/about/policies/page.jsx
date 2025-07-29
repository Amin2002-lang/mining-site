"use client";

import { useState } from 'react';
import SideMenu from '../../../components/SideMenu';

const OurPoliciePage = () => {
  const [activeMenuItem, setActiveMenuItem] = useState('our-polices');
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
                  OUR POLICIES
                </h2>
                <h1 className="px-2 sm:px-5 text-xl sm:text-2xl md:text-2xl lg:text-[2rem] xl:text-[3rem] font-bold leading-[1.05] tracking-tight max-w-4xl mb-4 lg:mb-15 mt-1">
                  Our Commitment to Safety, Ethics, and Sustainability
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8 px-2 sm:px-0">
                  At Unified Mining Group, our policies are the foundation of our operations. We are dedicated to upholding the highest standards in health, safety, environment, and community relations. Our commitment ensures a safe workplace, ethical business practices, and sustainable development for all stakeholders.
                </p>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 lg:mb-8 px-2 sm:px-0">
                  We regularly review and update our policies to reflect best practices and regulatory requirements, ensuring that our team, partners, and communities benefit from a responsible and forward-thinking approach to mining and exploration.
                </p>
              </div>

              {/* Second Text Block - Policies as Cards */}
              <div className="mb-8 lg:mb-12 px-2 sm:px-0">
                <p className="text-base sm:text-lg lg:text-xl text-gray-800 font-medium italic mb-6 lg:mb-8">
                  Our core policies include:
                </p>
                <div className="grid grid-cols-1 gap-6 lg:gap-8">
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Health & Safety</h3>
                    <p className="text-gray-700 text-base sm:text-lg">We prioritize the well-being of our employees and contractors through rigorous safety standards and continuous training.</p>
                  </div>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Environmental Responsibility</h3>
                    <p className="text-gray-700 text-base sm:text-lg">We minimize our environmental impact and promote sustainable resource management in all our activities.</p>
                  </div>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Community Engagement</h3>
                    <p className="text-gray-700 text-base sm:text-lg">We foster positive relationships with local communities, respecting their rights and supporting their development.</p>
                  </div>
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Ethical Conduct</h3>
                    <p className="text-gray-700 text-base sm:text-lg">We operate with integrity, transparency, and respect for all stakeholders.</p>
                  </div>
                </div>
                <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mt-8">
                  These policies guide every aspect of our business, from project planning to daily operations. We believe that responsible mining is essential for long-term success and value creation for everyone involved.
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

              {/* No images section, replaced by policy cards above */}

              {/* Final Text Block */}
              {/* Perenti Section */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurPoliciePage;