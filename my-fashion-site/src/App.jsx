import React from 'react';
import './index.css';
import './App.css';

// Import all components
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Collections from './components/Collections';
import ShopMock from './components/ShopMock';
import FabricLibrary from './components/FabricLibrary';
import SketchSlider from './components/SketchSlider';
import BTSVideos from './components/BTSVideos';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import WhatsAppFloat from './components/WhatsAppFloat';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Collections />
      <ShopMock />
      <FabricLibrary />
      <SketchSlider />
      <BTSVideos />
      <Testimonials />
      <BookingForm />
      <Footer />
      <WhatsAppFloat />
      
     </div>
  );
}

export default App;