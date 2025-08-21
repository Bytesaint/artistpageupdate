import React from 'react';
import { ExternalLink } from 'lucide-react';

const Music = () => {
  const platforms = [
    {
      name: 'Spotify',
      description: 'Stream on Spotify',
      embedUrl: 'https://open.spotify.com/embed/album/4aawyAB9vmqN3uQ7FjRGTy',
      color: '#1DB954'
    },
    {
      name: 'Apple Music',
      description: 'Listen on Apple Music',
      embedUrl: 'https://music.apple.com/us/album/example',
      color: '#FA233B'
    },
    {
      name: 'SoundCloud',
      description: 'Discover on SoundCloud',
      embedUrl: 'https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/293',
      color: '#FF5500'
    }
  ];

  return (
    <section id="music" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Music
          </h2>
          <p className="font-open-sans text-lg sm:text-xl text-white/80 max-w-2xl mx-auto px-4">
            Stream or download the latest releases across all major platforms
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {platforms.map((platform, index) => (
            <div key={platform.name} className="group bg-[#111111] rounded-lg p-4 sm:p-6 hover:bg-[#1a1a1a] transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-montserrat font-semibold text-lg sm:text-xl text-white">
                  {platform.name}
                </h3>
                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: platform.color }}></div>
              </div>
              
              <p className="font-open-sans text-sm sm:text-base text-white/70 mb-4 sm:mb-6">
                {platform.description}
              </p>

              <div className="aspect-video bg-gradient-to-br from-[#E50914]/10 to-[#FFD700]/10 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center`} style={{ backgroundColor: platform.color + '20' }}>
                    <ExternalLink size={24} className="text-white" />
                  </div>
                  <p className="font-open-sans text-white/80 text-xs sm:text-sm px-2">
                    Click to open {platform.name}
                  </p>
                </div>
              </div>

              <button 
                onClick={() => window.open(platform.embedUrl, '_blank')}
                className={`w-full py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-open-sans font-semibold text-sm sm:text-base text-white transition-all duration-300 group-hover:scale-105`}
                style={{ backgroundColor: platform.color }}
              >
                Listen on {platform.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Music;