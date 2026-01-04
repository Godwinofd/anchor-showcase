import React from 'react';
import { CheckCircle, ClipboardList, PieChart, RefreshCw, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

const Benefits: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "Consultation & Valuation",
      description: "We visit your property to provide an accurate rental valuation and discuss required compliance works or staging improvements.",
      icon: <ClipboardList className="h-6 w-6 text-primary-900" />
    },
    {
      id: 2,
      title: "Onboarding & Compliance",
      description: "We handle all safety certificates (Gas, EICR, EPC) and prepare the property for the market, ensuring full regulatory adherence.",
      icon: <CheckCircle className="h-6 w-6 text-primary-900" />
    },
    {
      id: 3,
      title: "Marketing & Tenant Find",
      description: "High-quality photography and listing on premium corporate portals. Rigorous vetting of all prospective tenants or guests.",
      icon: <RefreshCw className="h-6 w-6 text-primary-900" />
    },
    {
      id: 4,
      title: "Ongoing Management",
      description: "From rent collection to 2 A.M. emergencies, we handle everything. You receive a monthly statement and net payment.",
      icon: <PieChart className="h-6 w-6 text-primary-900" />
    }
  ];

  return (
    <div className="bg-white min-h-screen">
       <div className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:text-center">
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-900 mb-6">Why Partner With Anchor?</h1>
              <p className="mt-4 max-w-2xl text-xl text-slate-600 lg:mx-auto leading-relaxed">
                We remove the friction from property ownership, allowing you to focus on portfolio growth rather than daily operations.
              </p>
            </div>
        </div>
      </div>

      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary-900 mb-8">The Anchor Advantage</h2>
            <ul className="space-y-6">
              {[
                "Strict Tenant Vetting: Credit checks, employment references, and previous landlord history.",
                "Zero-Tolerance Arrears: Robust automated collection systems.",
                "Corporate Clients: Access to blue-chip company relocation contracts.",
                "Asset Protection: Regular property inspections with photographic reports.",
                "Regulatory Shield: We indemnify you against compliance oversights when managed fully.",
                "Volume Maintenance Rates: Savings passed directly to you from our contractor network."
              ].map((benefit, i) => (
                <li key={i} className="flex items-start p-4 rounded-lg hover:bg-stone-50 transition-colors">
                  <div className="bg-primary-100 rounded-full p-1 mt-0.5">
                    <CheckCircle className="h-5 w-5 text-primary-800 flex-shrink-0" />
                  </div>
                  <span className="ml-4 text-slate-700 text-lg leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative group">
             <div className="absolute top-0 left-0 w-full h-full bg-primary-900 rounded-xl transform translate-x-3 translate-y-3 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
             <img 
               src="https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=800" 
               alt="Property manager handing keys to new tenant" 
               className="relative rounded-xl shadow-lg w-full h-auto object-cover"
             />
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-primary-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Onboarding Process" subtitle="Simple, transparent, and fast." light={true} />
          
          <div className="mt-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {steps.map((step) => (
                <div key={step.id} className="relative group">
                  {step.id !== 4 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-700/50 -z-10"></div>
                  )}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-stone-50 border-4 border-accent-gold flex items-center justify-center mb-6 z-10 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-primary-100 text-sm leading-relaxed px-2">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-accent-gold/10 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary-900 mb-4">Switching agents is easier than you think</h2>
            <p className="text-slate-700 mb-8 text-lg">
                Already have a property manager? We handle the entire handover process, collecting keys and documents directly from your previous agent.
            </p>
            <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary-900 text-white font-bold py-4 px-8 rounded hover:bg-primary-800 transition-all shadow-md hover:-translate-y-1"
              >
                Start the Switch <ArrowRight className="h-5 w-5" />
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Benefits;