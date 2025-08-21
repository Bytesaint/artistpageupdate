import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#FFD700] hover:text-white transition-colors duration-300 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
        
        <h1 className="font-montserrat font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-8">
          Terms of Service
        </h1>
        
        <div className="prose prose-invert max-w-none">
          <div className="space-y-8">
            <section>
              <p className="font-open-sans text-white/80 text-lg mb-6">
                Last updated: January 2025
              </p>
              <p className="font-open-sans text-white/90 leading-relaxed mb-6">
                These Terms of Service ("Terms") govern your use of the Artist Name website and services. By accessing or using our services, you agree to be bound by these Terms.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Acceptance of Terms
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed">
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Use License
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of the materials on Artist Name's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="font-open-sans text-white/90 list-disc list-inside space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Intellectual Property
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed">
                All content on this website, including but not limited to music, lyrics, artwork, photographs, videos, and text, is the exclusive property of Artist Name and is protected by copyright, trademark, and other intellectual property laws. Unauthorized use is strictly prohibited.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                User Conduct
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                You agree not to use the service to:
              </p>
              <ul className="font-open-sans text-white/90 list-disc list-inside space-y-2">
                <li>Upload, post, or transmit any unlawful, harmful, or offensive content</li>
                <li>Impersonate any person or entity</li>
                <li>Interfere with or disrupt the service or servers</li>
                <li>Attempt to gain unauthorized access to any portion of the website</li>
                <li>Use automated systems to access the website</li>
              </ul>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Merchandise and Tickets
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                All merchandise sales and ticket purchases are subject to additional terms and conditions provided at the time of purchase. Prices are subject to change without notice. We reserve the right to refuse or cancel orders at our discretion.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Disclaimer
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed">
                The materials on Artist Name's website are provided on an 'as is' basis. Artist Name makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Limitations
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed">
                In no event shall Artist Name or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Artist Name's website, even if Artist Name or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Contact Information
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:{' '}
                <a href="mailto:legal@example.com" className="text-[#E50914] hover:text-[#FFD700] transition-colors duration-300">
                  legal@example.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;