import React from 'react';
import { ExternalLink, ShoppingCart } from 'lucide-react';

const Merch = () => {
  const products = [
    {
      name: 'Official Tour T-Shirt',
      price: '$25',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://shop.example.com/tshirt',
      description: 'Premium cotton tour merchandise'
    },
    {
      name: 'Limited Edition Vinyl',
      price: '$40',
      image: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://shop.example.com/vinyl',
      description: '180g vinyl with exclusive artwork'
    },
    {
      name: 'Artist Name Hoodie',
      price: '$55',
      image: 'https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://shop.example.com/hoodie',
      description: 'Comfortable premium hoodie'
    },
    {
      name: 'Signed Poster Set',
      price: '$30',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      link: 'https://shop.example.com/posters',
      description: 'Set of 3 hand-signed posters'
    }
  ];

  return (
    <section id="merch" className="py-20 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Merch
          </h2>
          <p className="font-open-sans text-lg sm:text-xl text-white/80 px-4">
            Official merchandise - Support the music you love
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div key={index} className="group bg-black rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 sm:h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-4 sm:p-6">
                <h3 className="font-montserrat font-semibold text-white text-base sm:text-lg mb-2">
                  {product.name}
                </h3>
                <p className="font-open-sans text-white/70 text-xs sm:text-sm mb-3">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="font-montserrat font-bold text-[#FFD700] text-lg sm:text-xl">
                    {product.price}
                  </span>
                  <button 
                    onClick={() => window.open(product.link, '_blank')}
                    className="bg-[#E50914] hover:bg-[#E50914]/90 text-white p-2 sm:p-3 rounded-full transition-all duration-300 transform group-hover:scale-110 flex items-center gap-2"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Merch;