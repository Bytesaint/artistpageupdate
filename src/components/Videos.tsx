import React from 'react';
import { PlayCircle } from 'lucide-react';

const Videos = () => {
  const videos = [
    {
      title: 'Official Music Video',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'The official music video for the latest single'
    },
    {
      title: 'Live Performance',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Live performance from the world tour'
    },
    {
      title: 'Behind the Scenes',
      embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Exclusive behind the scenes footage'
    }
  ];

  return (
    <section id="videos" className="py-20 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Videos
          </h2>
          <p className="font-open-sans text-lg sm:text-xl text-white/80 max-w-2xl mx-auto px-4">
            Watch the latest music videos, live performances, and exclusive content
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {videos.map((video, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg bg-black">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-[#E50914] rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300">
                    <PlayCircle size={32} className="text-white" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                  <h3 className="font-montserrat font-semibold text-white text-base sm:text-lg mb-1">
                    {video.title}
                  </h3>
                  <p className="font-open-sans text-white/80 text-xs sm:text-sm">
                    {video.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;