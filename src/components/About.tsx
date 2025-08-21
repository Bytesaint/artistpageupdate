import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 lg:mb-8 text-center lg:text-left">
              About
            </h2>
            <div className="space-y-4 lg:space-y-6">
              <p className="font-open-sans text-base lg:text-lg text-white/90 leading-relaxed text-center lg:text-left">
                Artist Name is a visionary musician known for blending contemporary sounds with timeless influences. 
                With roots deeply planted in diverse musical traditions, Artist Name has emerged as a distinctive voice 
                in the modern music landscape.
              </p>
              <p className="font-open-sans text-base lg:text-lg text-white/90 leading-relaxed text-center lg:text-left">
                Having performed at renowned venues worldwide and collaborated with acclaimed artists across genres, 
                Artist Name continues to push creative boundaries. Their sound seamlessly weaves together elements of 
                soul, electronic, and world music into a unique sonic experience.
              </p>
              <p className="font-open-sans text-base lg:text-lg text-white/90 leading-relaxed text-center lg:text-left">
                The latest album represents a bold new chapter, exploring themes of connection, transformation, 
                and the universal language of music that transcends all boundaries.
              </p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Artist Portrait"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-[#E50914]/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;