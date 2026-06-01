'use client';

import { HeroSection } from '@/components/sections/hero-section';
import { TrustBar } from '@/components/sections/trust-bar';
import { HistorySection } from '@/components/sections/history-section';
import { RoomsShowcase } from '@/components/sections/rooms-showcase';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { ServicesGrid } from '@/components/sections/services-grid';
import { ArchitectureSection } from '@/components/sections/architecture-section';
import { DirectBookingSection } from '@/components/sections/direct-booking-section';
import { GalleryPreview } from '@/components/sections/gallery-preview';
import { ContactMapSection } from '@/components/sections/contact-map-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <HistorySection />
      <RoomsShowcase />
      <TestimonialsSection />
      <ServicesGrid />
      <ArchitectureSection />
      <DirectBookingSection />
      <GalleryPreview />
      <ContactMapSection />
    </>
  );
}
