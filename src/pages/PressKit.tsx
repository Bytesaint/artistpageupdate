import React from 'react';
import { ArrowLeft, Download, Image, Music, FileText, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const PressKit = () => {
  const pressAssets = [
    {
      category: 'High-Resolution Photos',
      icon: Image,
      items: [
        { name: 'Artist Portrait - Studio (300dpi)', size: '5MB', format: 'JPG' },
        { name: 'Live Performance Photos (Set of 10)', size: '45MB', format: 'ZIP' },
        { name: 'Behind the Scenes (Set of 5)', size: '25MB', format: 'ZIP' }
      ]
    },
    {
      category: 'Music & Audio',
      icon: Music,
      items: [
        { name: 'Latest Single - High Quality', size: '8MB', format: 'WAV' },
        { name: 'Album Sampler (3 tracks)', size: '24MB', format: 'ZIP' },
        { name: 'Instrumental Versions', size: '20MB', format: 'ZIP' }
      ]
    },
    {
      category: 'Press Materials',
      icon: FileText,
      items: [
        { name: 'Official Biography', size: '150KB', format: 'PDF' },
        { name: 'Fact Sheet & Stats', size: '100KB', format: 'PDF' },
        { name: 'Press Release - Latest Album', size: '200KB', format: 'PDF' }
      ]
    },
    {
      category: 'Video Content',
      icon: Camera,
      items: [
        { name: 'Official Music Video (HD)', size: '250MB', format: 'MP4' },
        { name: 'Live Performance Clips', size: '180MB', format: 'ZIP' },
        { name: 'Interview Footage', size: '120MB', format: 'MP4' }
      ]
    }
  ];

  const handleDownload = (itemName: string) => {
    // Simulate download - in a real implementation, this would trigger actual file downloads
    alert(`Downloading: ${itemName}`);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#FFD700] hover:text-white transition-colors duration-300 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
        
        <div className="text-center mb-12">
          <h1 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Press Kit
          </h1>
          <p className="font-open-sans text-lg sm:text-xl text-white/80 max-w-3xl mx-auto">
            Download high-quality assets, press materials, and media content for editorial use. 
            All materials are available for press, media, and promotional purposes.
          </p>
        </div>

        {/* Artist Info Summary */}
        <div className="bg-[#111111] rounded-lg p-6 sm:p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Quick Facts
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-open-sans text-white/70">Artist Name:</span>
                  <span className="font-open-sans text-white font-medium">Artist Name</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-open-sans text-white/70">Genre:</span>
                  <span className="font-open-sans text-white font-medium">Contemporary/World Music</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-open-sans text-white/70">Latest Release:</span>
                  <span className="font-open-sans text-white font-medium">New Album (2025)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-open-sans text-white/70">Based:</span>
                  <span className="font-open-sans text-white font-medium">International</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-open-sans text-white/70">Management:</span>
                  <span className="font-open-sans text-white font-medium">manager@example.com</span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Artist Press Photo"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Download Sections */}
        <div className="space-y-8">
          {pressAssets.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <div key={categoryIndex} className="bg-[#111111] rounded-lg p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-[#E50914] rounded-full p-3">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <h3 className="font-montserrat font-semibold text-xl sm:text-2xl text-white">
                    {category.category}
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="bg-black rounded-lg p-4 hover:bg-[#1a1a1a] transition-colors duration-300">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-open-sans font-medium text-white text-sm sm:text-base">
                          {item.name}
                        </h4>
                        <span className="bg-[#FFD700] text-black text-xs font-semibold px-2 py-1 rounded">
                          {item.format}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-open-sans text-white/60 text-sm">
                          {item.size}
                        </span>
                        <button
                          onClick={() => handleDownload(item.name)}
                          className="bg-[#E50914] hover:bg-[#E50914]/90 text-white p-2 rounded-full transition-all duration-300 transform hover:scale-110"
                        >
                          <Download size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Usage Guidelines */}
        <div className="bg-[#111111] rounded-lg p-6 sm:p-8 mt-12">
          <h3 className="font-montserrat font-semibold text-xl sm:text-2xl text-[#FFD700] mb-4">
            Usage Guidelines
          </h3>
          <div className="space-y-4">
            <p className="font-open-sans text-white/90 leading-relaxed">
              All materials in this press kit are available for editorial, press, and promotional use only. 
              Commercial use requires prior written permission.
            </p>
            <ul className="font-open-sans text-white/90 list-disc list-inside space-y-2">
              <li>Credit "Artist Name" when using photos or materials</li>
              <li>Do not alter or modify images without permission</li>
              <li>High-resolution files are available upon request</li>
              <li>For additional materials or custom requests, contact our press team</li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center mt-12 p-6 sm:p-8 bg-gradient-to-r from-[#E50914]/20 to-[#FFD700]/20 rounded-lg">
          <h3 className="font-montserrat font-semibold text-xl sm:text-2xl text-white mb-4">
            Need More Information?
          </h3>
          <p className="font-open-sans text-white/90 mb-6">
            For additional press materials, interview requests, or custom assets, please contact our press team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:press@example.com"
              className="bg-[#E50914] hover:bg-[#E50914]/90 text-white px-6 py-3 rounded-full font-open-sans font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Contact Press Team
            </a>
            <a
              href="mailto:booking@example.com"
              className="bg-transparent border-2 border-[#FFD700] hover:bg-[#FFD700] hover:text-black text-[#FFD700] px-6 py-3 rounded-full font-open-sans font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Booking Inquiries
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PressKit;