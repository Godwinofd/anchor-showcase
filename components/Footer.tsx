import React from 'react';
import { Link } from 'react-router-dom';
import { Anchor, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Anchor className="h-6 w-6 text-accent-gold" />
              <span className="font-serif font-bold text-xl text-white">ANCHOR</span>
            </div>
            <p className="text-primary-100 text-sm leading-relaxed mb-6">
              Professional property management solutions for landlords who value reliability, compliance, and asset protection.
            </p>
          </div>

          <div className="col-span-1">
            <h3 className="font-serif font-bold text-lg mb-4 text-accent-gold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-primary-100">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/benefits" className="hover:text-white transition-colors">Landlord Benefits</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-serif font-bold text-lg mb-4 text-accent-gold">Services</h3>
            <ul className="space-y-2 text-sm text-primary-100">
              <li>Fully Managed Short Lets</li>
              <li>Serviced Accommodation</li>
              <li>Maintenance & Repairs</li>
              <li>Compliance & Safety</li>
              <li>Guest Communication</li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="font-serif font-bold text-lg mb-4 text-accent-gold">Contact</h3>
            <ul className="space-y-3 text-sm text-primary-100">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent-gold flex-shrink-0" />
                <span>123 Business District,<br/>Financial Center, London, UK</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent-gold flex-shrink-0" />
                <span>+44 (0) 20 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent-gold flex-shrink-0" />
                <span>management@anchorpm.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-primary-200">
          <p>&copy; {new Date().getFullYear()} Anchor Property Management. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Engagement</span>
            <span>Compliance Statement</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;