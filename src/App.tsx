/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  const [selectedPuja, setSelectedPuja] = useState('');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPujaForBooking = (pujaTitle: string) => {
    setSelectedPuja(pujaTitle);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onBookClick={scrollToBooking} />
      <main className="flex-1">
        <Hero onScrollToBooking={scrollToBooking} />
        <AboutSection />
        <ServicesSection onSelectPujaForBooking={handleSelectPujaForBooking} />
        <GallerySection />
        <BookingSection selectedPuja={selectedPuja} />
      </main>
      <ContactFooter />
    </div>
  );
}
