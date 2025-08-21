import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Privacy Policy', url: '/privacy', external: false },
    { label: 'Terms of Service', url: '/terms', external: false },
    { label: 'Press Kit', url: '/press', external: false }
  ];

  return (
    <footer id="footer" className="bg-[#111111] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <div className="font-montserrat font-bold text-2xl text-white mb-2">
              Artist Name
            </div>
            <p className="font-open-sans text-white/60">
              © {currentYear} Artist Name. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                to={link.url}
                className="font-open-sans text-white/60 hover:text-[#FFD700] transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="font-open-sans text-white/40 text-sm">
            Made with ♥ for the music
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;