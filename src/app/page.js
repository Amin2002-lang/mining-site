import React from 'react';

import HeroCarousel from '../components/HeroSection';
import UMGSupportBanner from '../components/UMGSupportBanner';
import News from '../components/news';

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <UMGSupportBanner />
      <News />
    </>
  );
}
     

