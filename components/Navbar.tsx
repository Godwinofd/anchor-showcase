import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Anchor, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Landlord Benefits', path: '/benefits' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-0' : 'bg-white border-b border-gray-100 py-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2.5 group" onClick={closeMenu}>
              <div className="bg-primary-900 p-2.5 rounded-lg transition-transform group-hover:scale-105 shadow-md">
                <Anchor className="h-6 w-6 text-accent-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-primary-900 leading-none tracking-tight">ANCHOR</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold mt-1">Property Management</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-primary-800 bg-primary-50'
                    : 'text-slate-600 hover:text-primary-900 hover:bg-stone-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="ml-4 pl-4 border-l border-gray-200">
               <Link
                to="/contact"
                className="bg-primary-900 text-white px-6 py-2.5 rounded-md text-sm font-bold hover:bg-primary-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                Partner With Us
              </Link>
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-primary-900 p-2 focus:outline-none hover:bg-stone-100 rounded-md transition-colors"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-primary-50 text-primary-900'
                    : 'text-slate-600 hover:bg-stone-50 hover:text-primary-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
             <Link
              to="/contact"
              onClick={closeMenu}
              className="block w-full text-center mt-6 bg-primary-900 text-white px-5 py-4 rounded-lg text-base font-bold hover:bg-primary-800 transition-colors shadow-md"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;