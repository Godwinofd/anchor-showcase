import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Get in Touch</h1>
           <p className="text-xl text-primary-100 max-w-2xl mx-auto">Start the conversation about your property management needs with our expert team.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          
          {/* Contact Info */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-stone-100 lg:bg-transparent lg:shadow-none lg:border-none lg:p-0">
            <h2 className="text-3xl font-serif font-bold text-primary-900 mb-6">Contact Information</h2>
            <p className="text-slate-600 mb-10 leading-relaxed text-lg">
              Whether you have a single investment property or a large portfolio, our team is ready to provide a tailored management proposal.
            </p>

            <div className="space-y-10">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-full bg-stone-100 text-primary-900 shadow-sm">
                    <MapPin className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-primary-900">Head Office</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">
                    123 Business District, Financial Center<br />
                    London, EC1A 1BB<br />
                    United Kingdom
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-full bg-stone-100 text-primary-900 shadow-sm">
                    <Phone className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-primary-900">Phone</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">
                    <span className="block font-medium">Main: +44 (0) 20 1234 5678</span>
                    <span className="block text-slate-500 text-sm">Emergency: +44 (0) 20 1234 9999</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-full bg-stone-100 text-primary-900 shadow-sm">
                    <Mail className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-primary-900">Email</h3>
                  <p className="mt-2 text-slate-600">
                    <a href="mailto:management@anchorpm.com" className="hover:text-accent-gold transition-colors font-medium">
                      management@anchorpm.com
                    </a>
                  </p>
                </div>
              </div>

               <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-full bg-stone-100 text-primary-900 shadow-sm">
                    <Clock className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-lg font-bold text-primary-900">Office Hours</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">
                    Mon - Fri: 09:00 - 18:00<br/>
                    Sat: 10:00 - 14:00<br/>
                    Sun: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-stone-200">
            <h2 className="text-2xl font-serif font-bold text-primary-900 mb-2">Request a Consultation</h2>
            <p className="text-slate-500 mb-8 text-sm">Fill in the details below and we will contact you within 24 hours.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="first-name" className="block text-sm font-semibold text-primary-900 mb-2">First name</label>
                  <input
                    type="text"
                    name="first-name"
                    id="first-name"
                    className="block w-full rounded-lg border-stone-200 bg-stone-50 text-stone-900 shadow-sm focus:bg-white focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 sm:text-sm p-3.5 transition-all duration-200 ease-in-out outline-none"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="last-name" className="block text-sm font-semibold text-primary-900 mb-2">Last name</label>
                  <input
                    type="text"
                    name="last-name"
                    id="last-name"
                    className="block w-full rounded-lg border-stone-200 bg-stone-50 text-stone-900 shadow-sm focus:bg-white focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 sm:text-sm p-3.5 transition-all duration-200 ease-in-out outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-primary-900 mb-2">Email address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="block w-full rounded-lg border-stone-200 bg-stone-50 text-stone-900 shadow-sm focus:bg-white focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 sm:text-sm p-3.5 transition-all duration-200 ease-in-out outline-none"
                  placeholder="john@example.com"
                />
              </div>

               <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-primary-900 mb-2">Phone number</label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  className="block w-full rounded-lg border-stone-200 bg-stone-50 text-stone-900 shadow-sm focus:bg-white focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 sm:text-sm p-3.5 transition-all duration-200 ease-in-out outline-none"
                  placeholder="+44 7000 000000"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-semibold text-primary-900 mb-2">I am interested in</label>
                <div className="relative">
                  <select
                    id="interest"
                    name="interest"
                    className="block w-full rounded-lg border-stone-200 bg-stone-50 text-stone-900 shadow-sm focus:bg-white focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 sm:text-sm p-3.5 transition-all duration-200 ease-in-out outline-none appearance-none"
                  >
                    <option>Fully Managed Service</option>
                    <option>Tenant Find Only</option>
                    <option>Serviced Accommodation</option>
                    <option>Portfolio Review</option>
                    <option>Other</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-primary-900 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="block w-full rounded-lg border-stone-200 bg-stone-50 text-stone-900 shadow-sm focus:bg-white focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 sm:text-sm p-3.5 transition-all duration-200 ease-in-out outline-none"
                  placeholder="Tell us about your property portfolio..."
                ></textarea>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-lg shadow-md text-base font-bold text-white bg-primary-900 hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-900 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Submit Enquiry <ArrowRight className="h-5 w-5" />
                </button>
                <p className="mt-4 text-xs text-center text-slate-400">
                  By submitting this form, you agree to our privacy policy. Your data is secure and will never be shared.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;