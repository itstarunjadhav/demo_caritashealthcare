import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { CompanyIntro } from '@/components/sections/CompanyIntro';
import { GlobalStats } from '@/components/sections/GlobalStats';
import { TherapeuticAreas } from '@/components/sections/TherapeuticAreas';
import { GlobalPresence } from '@/components/sections/GlobalPresence';
import { ProductShowcase } from '@/components/sections/ProductShowcase';
import { Manufacturing } from '@/components/sections/Manufacturing';
import { Regulatory } from '@/components/sections/Regulatory';
import { News } from '@/components/sections/News';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import aboutScientists from '@/assets/images/about-scientists.jpg';
import manufacturingCleanroom from '@/assets/images/manufacturing-cleanroom.jpg';

export function Home() {
  return (
    <>
      <Hero />
      <CompanyIntro labImage={aboutScientists} />
      <GlobalStats />
      <TherapeuticAreas />
      <GlobalPresence />
      <ProductShowcase />
      <Manufacturing cleanroomImage={manufacturingCleanroom} />
      <Regulatory />
      <News />
      <PartnershipCTA />
    </>
  );
}
