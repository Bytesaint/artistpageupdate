import React, { useState } from 'react';
import { Mail, User, Check } from 'lucide-react';

const Newsletter = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="newsletter" className="py-20 bg-gradient-to-r from-[#E50914] to-[#FFD700]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-black/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 lg:p-12">
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Join the Fan Club
          </h2>
          <p className="font-open-sans text-base sm:text-lg lg:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            Get exclusive updates, early access to tickets, free downloads, and be the first to know about new releases
          </p>

          {isSubmitted ? (
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 sm:p-8 max-w-md mx-auto">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-green-500 rounded-full p-3">
                  <Check size={24} className="text-white" />
                </div>
              </div>
              <h3 className="font-montserrat font-semibold text-white text-lg sm:text-xl mb-2">
                Welcome to the Family!
              </h3>
              <p className="font-open-sans text-sm sm:text-base text-white/90">
                Check your email for a special welcome gift
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-sm sm:max-w-md mx-auto">
              <div className="space-y-4 sm:space-y-6">
                <div className="relative">
                  <User className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-white/70" size={18} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white placeholder-white/70 font-open-sans text-sm sm:text-base focus:outline-none focus:border-white/60 focus:bg-white/30 transition-all duration-300"
                  />
                </div>
                
                <div className="relative">
                  <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-white/70" size={18} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white placeholder-white/70 font-open-sans text-sm sm:text-base focus:outline-none focus:border-white/60 focus:bg-white/30 transition-all duration-300"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-black hover:bg-black/80 text-white py-3 sm:py-4 px-6 sm:px-8 rounded-full font-open-sans font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  Subscribe
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;