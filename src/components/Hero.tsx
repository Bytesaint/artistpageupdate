import React from 'react';
import { Play, Users } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="font-montserrat font-bold text-5xl sm:text-6xl lg:text-8xl text-white mb-4 tracking-tight">
          Artist Name
        </h1>
        <p className="font-open-sans text-lg sm:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-12 font-light px-4">
          Official Website | New Album Out Now
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
          <button
            onClick={() => scrollToSection('#music')}
            className="group bg-[#E50914] hover:bg-[#E50914]/90 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-open-sans font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <Play size={20} className="group-hover:scale-110 transition-transform duration-300" />
            Listen Now
          </button>
          
          <button
            onClick={() => scrollToSection('#newsletter')}
            className="group bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-open-sans font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center gap-3 w-full sm:w-auto justify-center"
          >
            <Users size={20} className="group-hover:scale-110 transition-transform duration-300" />
            Join Fan Club
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;