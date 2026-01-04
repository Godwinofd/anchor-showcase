import React from 'react';
import { Home, Key, Wrench, Briefcase, Users, BarChart } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Key className="h-8 w-8 text-accent-gold" />,
      title: "Fully Managed Short Lets",
      description: "Complete hands-off management for short-term rental properties. We handle listing optimization, dynamic pricing, guest vetting, and 24/7 check-ins.",
    },
    {
      icon: <Briefcase className="h-8 w-8 text-accent-gold" />,
      title: "Corporate Housing Management",
      description: "Tailored solutions for properties targeting business travelers. We partner with relocation agencies and corporations to secure high-quality, long-term tenants.",
    },
    {
      icon: <Wrench className="h-8 w-8 text-accent-gold" />,
      title: "Maintenance & Facility Management",
      description: "Proactive property care. From emergency repairs to scheduled cosmetic upgrades, our in-house team ensures your asset maintains its value.",
    },
    {
      icon: <Users className="h-8 w-8 text-accent-gold" />,
      title: "Guest Relations & Concierge",
      description: "We provide a hotel-standard experience for occupants, leading to better reviews, higher occupancy rates, and repeat bookings.",
    },
    {
      icon: <Home className="h-8 w-8 text-accent-gold" />,
      title: "Serviced Accommodation Setup",
      description: "Guidance on converting buy-to-lets into high-yield serviced accommodation. Interior design, staging, and photography packages available.",
    },
    {
      icon: <BarChart className="h-8 w-8 text-accent-gold" />,
      title: "Performance Analytics",
      description: "Detailed quarterly reports analyzing occupancy trends, revenue per available room (RevPAR), and market benchmarking.",
    },
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Header */}
      <div className="bg-primary-900 py-24 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Services</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto font-light leading-relaxed">
            Comprehensive management solutions designed to maximize yield while minimizing risk and operational overhead.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col group h-full">
              <div className="bg-primary-900 p-8 flex justify-center items-center group-hover:bg-primary-800 transition-colors duration-300 relative overflow-hidden">
                 <div className="absolute inset-0 bg-white/5 transform -skew-x-12 translate-x-full group-hover:translate-x-[-100%] transition-transform duration-700"></div>
                {service.icon}
              </div>
              <div className="p-8 flex-grow">
                <h3 className="text-xl font-bold text-primary-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table Section */}
      <div className="bg-white py-24 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Service Levels" subtitle="Choose the level of engagement that suits your investment strategy." />
          
          <div className="overflow-x-auto mt-16 rounded-xl shadow-lg border border-stone-100">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-stone-50">
                <tr>
                  <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Feature</th>
                  <th scope="col" className="px-6 py-5 text-center text-xs font-bold text-primary-900 uppercase tracking-wider">Tenant Find Only</th>
                  <th scope="col" className="px-6 py-5 text-center text-xs font-bold text-primary-900 uppercase tracking-wider">Rent Collection</th>
                  <th scope="col" className="px-6 py-5 text-center text-xs font-bold text-white bg-primary-900 uppercase tracking-wider">Fully Managed</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {[
                  { feature: "Marketing & Photography", tf: true, rc: true, fm: true },
                  { feature: "Tenant Vetting & Checks", tf: true, rc: true, fm: true },
                  { feature: "Lease Preparation", tf: true, rc: true, fm: true },
                  { feature: "Rent Collection", tf: false, rc: true, fm: true },
                  { feature: "Arrears Pursuit", tf: false, rc: true, fm: true },
                  { feature: "Maintenance Coordination", tf: false, rc: false, fm: true },
                  { feature: "24/7 Emergency Support", tf: false, rc: false, fm: true },
                  { feature: "Quarterly Inspections", tf: false, rc: false, fm: true },
                  { feature: "Legal Compliance Updates", tf: false, rc: false, fm: true },
                ].map((row, idx) => (
                  <tr key={idx} className={`hover:bg-primary-50/30 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}`}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-stone-800">{row.feature}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-slate-400">{row.tf ? <span className="text-primary-600 font-bold">✓</span> : '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-slate-400">{row.rc ? <span className="text-primary-600 font-bold">✓</span> : '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-bold bg-primary-50/30 text-primary-900 border-x border-primary-100/50">{row.fm ? '✓' : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-16 text-center">
             <Link
                to="/contact"
                className="inline-flex justify-center items-center px-10 py-4 border border-transparent text-base font-bold rounded-lg bg-primary-900 text-white hover:bg-primary-800 transition-all shadow-md hover:shadow-xl hover:-translate-y-1"
              >
                Discuss Your Requirements
              </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;