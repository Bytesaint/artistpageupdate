import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Music from './components/Music';
import Videos from './components/Videos';
import Tour from './components/Tour';
import Merch from './components/Merch';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import PressKit from './pages/PressKit';

function App() {
  return (
    <div className="font-open-sans">
      <Routes>
        <Route path="/" element={
          <>
            <Navigation />
            <Hero />
            <About />
            <Music />
            <Videos />
            <Tour />
            <Merch />
            <Newsletter />
            <Contact />
            <Footer />
          </>
        } />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/press" element={<PressKit />} />
      </Routes>
    </div>
  );
}

export default App;