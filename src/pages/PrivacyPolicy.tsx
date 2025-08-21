import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
          Privacy Policy
        </h1>
        
        <div className="prose prose-invert max-w-none">
          <div className="space-y-8">
            <section>
              <p className="font-open-sans text-white/80 text-lg mb-6">
                Last updated: January 2025
              </p>
              <p className="font-open-sans text-white/90 leading-relaxed mb-6">
                Artist Name ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or interact with our services.
              </p>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Information We Collect
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-montserrat font-medium text-xl text-white mb-2">Personal Information</h3>
                  <p className="font-open-sans text-white/90 leading-relaxed">
                    We may collect personal information that you voluntarily provide, including:
                  </p>
                  <ul className="font-open-sans text-white/90 list-disc list-inside mt-2 space-y-1">
                    <li>Name and email address (newsletter signup)</li>
                    <li>Contact information (booking inquiries)</li>
                    <li>Purchase information (merchandise orders)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-montserrat font-medium text-xl text-white mb-2">Usage Information</h3>
                  <p className="font-open-sans text-white/90 leading-relaxed">
                    We automatically collect certain information about your device and usage patterns, including:
                  </p>
                  <ul className="font-open-sans text-white/90 list-disc list-inside mt-2 space-y-1">
                    <li>IP address and browser information</li>
                    <li>Pages visited and time spent on site</li>
                    <li>Referring website information</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                How We Use Your Information
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="font-open-sans text-white/90 list-disc list-inside space-y-2">
                <li>Send newsletters and updates about new music, tours, and merchandise</li>
                <li>Process merchandise orders and ticket purchases</li>
                <li>Respond to inquiries and provide customer support</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Information Sharing
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="font-open-sans text-white/90 list-disc list-inside space-y-2">
                <li>With service providers who assist in our operations (email services, payment processors)</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transfer or merger</li>
              </ul>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Your Rights
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="font-open-sans text-white/90 list-disc list-inside space-y-2">
                <li>Access, update, or delete your personal information</li>
                <li>Unsubscribe from our mailing list at any time</li>
                <li>Request information about how we use your data</li>
                <li>File a complaint with relevant data protection authorities</li>
              </ul>
            </section>

            <section>
              <h2 className="font-montserrat font-semibold text-2xl text-[#FFD700] mb-4">
                Contact Us
              </h2>
              <p className="font-open-sans text-white/90 leading-relaxed">
                If you have questions about this Privacy Policy, please contact us at:{' '}
                <a href="mailto:privacy@example.com" className="text-[#E50914] hover:text-[#FFD700] transition-colors duration-300">
                  privacy@example.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;