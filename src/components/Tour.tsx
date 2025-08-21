import React from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

const Tour = () => {
  const events = [
    {
      date: '2025-09-10',
      location: 'Lagos, Nigeria - Freedom Park',
      ticketsLink: 'https://tickets.example.com/lagos',
      sold_out: false
    },
    {
      date: '2025-09-15',
      location: 'Accra, Ghana - National Theatre',
      ticketsLink: 'https://tickets.example.com/accra',
      sold_out: false
    },
    {
      date: '2025-10-05',
      location: 'London, UK - O2 Arena',
      ticketsLink: 'https://tickets.example.com/london',
      sold_out: true
    },
    {
      date: '2025-10-12',
      location: 'New York, USA - Madison Square Garden',
      ticketsLink: 'https://tickets.example.com/nyc',
      sold_out: false
    },
    {
      date: '2025-10-20',
      location: 'Los Angeles, USA - Hollywood Bowl',
      ticketsLink: 'https://tickets.example.com/la',
      sold_out: false
    },
    {
      date: '2025-11-02',
      location: 'Toronto, Canada - Scotiabank Arena',
      ticketsLink: 'https://tickets.example.com/toronto',
      sold_out: false
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="tour" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Tour Dates
          </h2>
          <p className="font-open-sans text-lg sm:text-xl text-white/80 px-4">
            Catch the world tour live - Limited tickets available
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {events.map((event, index) => (
            <div key={index} className="group bg-[#111111] hover:bg-[#1a1a1a] rounded-lg p-4 sm:p-6 transition-all duration-300 border border-white/10 hover:border-[#FFD700]/30">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <Calendar size={20} className="text-[#FFD700]" />
                    <span className="font-open-sans text-sm sm:text-base text-white/80">
                      {formatDate(event.date)}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-3">
                    <MapPin size={20} className="text-[#E50914]" />
                    <span className="font-montserrat font-semibold text-white text-base sm:text-lg">
                      {event.location}
                    </span>
                  </div>
                </div>
                
                <div className="flex-shrink-0 mt-2 lg:mt-0">
                  {event.sold_out ? (
                    <span className="bg-white/10 text-white/60 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-open-sans font-semibold text-sm sm:text-base w-full sm:w-auto text-center block">
                      Sold Out
                    </span>
                  ) : (
                    <button 
                      onClick={() => window.open(event.ticketsLink, '_blank')}
                      className="bg-[#E50914] hover:bg-[#E50914]/90 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-open-sans font-semibold text-sm sm:text-base transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto"
                    >
                      Get Tickets
                      <ExternalLink size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tour;