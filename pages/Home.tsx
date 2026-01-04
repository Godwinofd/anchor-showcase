import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, TrendingUp, Clock, FileText } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-primary-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1600"
            alt="Modern luxury property exterior"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/95 to-primary-900/60"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="lg:w-2/3">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 tracking-tight">
              Stress-Free Property Management <span className="text-accent-gold">for Professionals</span>
            </h1>
            <p className="text-xl text-primary-50 mb-10 max-w-2xl leading-relaxed font-light">
              We provide secure, transparent, and structured management solutions for landlords who treat property as a serious asset class.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-bold rounded bg-accent-gold text-white hover:bg-yellow-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Request Consultation
              </Link>
              <Link
                to="/services"
                className="inline-flex justify-center items-center px-8 py-4 border border-white text-base font-bold rounded text-white hover:bg-white hover:text-primary-900 transition-all hover:-translate-y-0.5"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-stone-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold tracking-widest text-slate-400 uppercase mb-6">Trusted By Partners & Industry Bodies</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 grayscale mix-blend-multiply items-center">
             {/* Placeholder for partner logos - using styled text for frontend demo */}
             <div className="flex items-center justify-center font-serif font-bold text-2xl text-slate-600 tracking-tighter">TRUSTPILOT</div>
             <div className="flex items-center justify-center font-serif font-bold text-2xl text-slate-600 tracking-tighter">RIGHTMOVE</div>
             <div className="flex items-center justify-center font-serif font-bold text-2xl text-slate-600 tracking-tighter">ZOOPLA</div>
             <div className="flex items-center justify-center font-serif font-bold text-2xl text-slate-600 tracking-tighter">NRLA</div>
          </div>
        </div>
      </div>

      {/* Intro Section */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Designed for Peace of Mind" 
          subtitle="Our approach is grounded in corporate responsibility and rigorous operational standards."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-10 rounded-xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="bg-primary-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-900 transition-colors duration-300">
              <ShieldCheck className="h-8 w-8 text-primary-900 group-hover:text-accent-gold transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-primary-900 mb-4">Total Compliance</h3>
            <p className="text-slate-600 leading-relaxed">
              We stay ahead of regulatory changes so you don't have to. Gas safety, EICR, and licensing are managed proactively to ensure you are never at risk.
            </p>
          </div>

          <div className="bg-white p-10 rounded-xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="bg-primary-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-900 transition-colors duration-300">
              <FileText className="h-8 w-8 text-primary-900 group-hover:text-accent-gold transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-primary-900 mb-4">Transparent Reporting</h3>
            <p className="text-slate-600 leading-relaxed">
              Monthly statements, clear invoicing, and real-time portal access. You'll always know exactly how your asset is performing down to the penny.
            </p>
          </div>

          <div className="bg-white p-10 rounded-xl shadow-sm border border-stone-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="bg-primary-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-900 transition-colors duration-300">
              <TrendingUp className="h-8 w-8 text-primary-900 group-hover:text-accent-gold transition-colors duration-300" />
            </div>
            <h3 className="text-xl font-bold text-primary-900 mb-4">Yield Optimization</h3>
            <p className="text-slate-600 leading-relaxed">
              Our market analysis ensures your rental rates are competitive, minimizing void periods and maximizing annual returns through dynamic pricing strategies.
            </p>
          </div>
        </div>
      </div>

      {/* Feature Split Section */}
      <div className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative group">
              <div className="absolute -inset-4 bg-accent-gold/20 rounded-xl transform rotate-2 transition-transform group-hover:rotate-1"></div>
               <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800" 
                alt="Modern minimalist living room interior" 
                className="relative rounded-lg shadow-2xl w-full h-auto object-cover transform transition-transform group-hover:scale-[1.01]"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 mb-8 leading-tight">
                Why Corporate Landlords Trust Anchor
              </h2>
              <div className="space-y-8">
                <div className="flex group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-14 w-14 rounded-full bg-primary-900 text-accent-gold shadow-md group-hover:scale-110 transition-transform">
                      <Clock className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-bold text-primary-900">24/7 Response Teams</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed">
                      Issues don't adhere to business hours. Our dedicated maintenance teams are on standby around the clock to protect your property and tenants.
                    </p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-14 w-14 rounded-full bg-primary-900 text-accent-gold shadow-md group-hover:scale-110 transition-transform">
                      <ShieldCheck className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-bold text-primary-900">Guaranteed Rent Options</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed">
                      For eligible properties, we offer fixed-income agreements that pay you regardless of occupancy, eliminating market volatility risk.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-10">
                <Link to="/benefits" className="inline-flex items-center text-primary-700 font-bold hover:text-accent-gold transition-colors text-lg border-b-2 border-primary-700 hover:border-accent-gold pb-1">
                  View all Landlord Benefits &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-900 py-20 relative overflow-hidden">
        {/* Abstract pattern background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Ready to secure your investment?
          </h2>
          <p className="text-primary-100 text-lg md:text-xl mb-10 leading-relaxed">
            Speak with one of our senior property managers today to discuss your portfolio needs and receive a free rental valuation.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-accent-gold text-white font-bold py-4 px-10 rounded hover:bg-yellow-600 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;