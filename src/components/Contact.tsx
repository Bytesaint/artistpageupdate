import React from 'react';
import { Mail, Instagram, Youtube, Twitter } from 'lucide-react';

const Contact = () => {
  const emails = {
    management: 'manager@example.com',
    booking: 'booking@example.com',
    general: 'contact@example.com'
  };

  const socialLinks = [
    {
      platform: 'Instagram',
      url: 'https://instagram.com/artistname',
      icon: Instagram,
      color: '#E4405F'
    },
    {
      platform: 'YouTube',
      url: 'https://youtube.com/artistname',
      icon: Youtube,
      color: '#FF0000'
    },
    {
      platform: 'X',
      url: 'https://twitter.com/artistname',
      icon: Twitter,
      color: '#1DA1F2'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Contact & Booking
          </h2>
          <p className="font-open-sans text-lg sm:text-xl text-white/80 px-4">
            For bookings, collaborations, and press inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="font-montserrat font-semibold text-xl sm:text-2xl text-white mb-4 sm:mb-6 text-center lg:text-left">
              Get In Touch
            </h3>
            
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-[#111111] rounded-lg p-4 sm:p-6">
                <h4 className="font-open-sans font-semibold text-[#FFD700] mb-2 text-sm sm:text-base">
                  Management
                </h4>
                <a
                  href={`mailto:${emails.management}`}
                  className="font-open-sans text-sm sm:text-base text-white/80 hover:text-[#E50914] transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={16} />
                  {emails.management}
                </a>
              </div>
              
              <div className="bg-[#111111] rounded-lg p-4 sm:p-6">
                <h4 className="font-open-sans font-semibold text-[#FFD700] mb-2 text-sm sm:text-base">
                  Booking
                </h4>
                <a
                  href={`mailto:${emails.booking}`}
                  className="font-open-sans text-sm sm:text-base text-white/80 hover:text-[#E50914] transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={16} />
                  {emails.booking}
                </a>
              </div>
              
              <div className="bg-[#111111] rounded-lg p-4 sm:p-6">
                <h4 className="font-open-sans font-semibold text-[#FFD700] mb-2 text-sm sm:text-base">
                  General
                </h4>
                <a
                  href={`mailto:${emails.general}`}
                  className="font-open-sans text-sm sm:text-base text-white/80 hover:text-[#E50914] transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={16} />
                  {emails.general}
                </a>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-montserrat font-semibold text-xl sm:text-2xl text-white mb-4 sm:mb-6 text-center lg:text-left">
              Follow The Journey
            </h3>
            
            <div className="space-y-3 sm:space-y-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-[#111111] hover:bg-[#1a1a1a] rounded-lg p-4 sm:p-6 block transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: social.color + '20' }}
                      >
                        <IconComponent size={20} className="text-white sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <h4 className="font-montserrat font-semibold text-white text-base sm:text-lg">
                          {social.platform}
                        </h4>
                        <p className="font-open-sans text-white/60 text-xs sm:text-sm">
                          @artistname
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;