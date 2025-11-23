import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Nature } from './components/Nature';
import { Rules } from './components/Rules';
import { Pricing } from './components/Pricing';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { BookingModal } from './components/BookingModal';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="font-sans selection:bg-accent selection:text-white text-dark">
      <Navbar />
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <About />
        <Nature />
        <Rules />
        <Pricing onOpenModal={() => setIsModalOpen(true)} />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;