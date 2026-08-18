import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Menu from './sections/Menu';
import BulkOrders from './sections/BulkOrders';
import Gallery from './sections/Gallery';
import About from './sections/About';
import WhyChooseUs from './sections/WhyChooseUs';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import MobileStickyCTA from './components/MobileStickyCTA';
import EnquiryModal from './components/EnquiryModal';

export default function App() {
  const [selectedDishModal, setSelectedDishModal] = useState(null);

  const handleOpenDishQuote = (dishName) => {
    setSelectedDishModal(dishName);
  };

  const handleCloseModal = () => {
    setSelectedDishModal(null);
  };

  return (
    <div className="app-main-wrapper">
      {/* 1. NAVBAR */}
      <Navbar onOpenQuoteModal={() => handleOpenDishQuote('General Bulk Catering')} />

      {/* 2. HERO */}
      <Hero />

      {/* 3. SERVICES */}
      <Services />

      {/* 4. MENU / SPECIALITIES */}
      <Menu onSelectDishForQuote={handleOpenDishQuote} />

      {/* 5. BULK ORDER / EVENT CATERING */}
      <BulkOrders />

      {/* 6. GALLERY */}
      <Gallery />

      {/* 7. ABOUT */}
      <About />

      {/* 8. WHY CHOOSE US */}
      <WhyChooseUs />

      {/* 9. TESTIMONIALS */}
      <Testimonials />

      {/* 10. CONTACT / GET A QUOTE */}
      <Contact preselectedDish={selectedDishModal} />

      {/* 11. FOOTER */}
      <Footer />

      {/* MOBILE STICKY CTA */}
      <MobileStickyCTA />

      {/* ENQUIRY MODAL */}
      <EnquiryModal dishName={selectedDishModal} onClose={handleCloseModal} />
    </div>
  );
}
