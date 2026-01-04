import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { Link } from 'react-router-dom';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full py-6 text-left flex justify-between items-center focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`text-lg font-medium ${isOpen ? 'text-primary-600' : 'text-primary-900'} group-hover:text-primary-600 transition-colors`}>
          {question}
        </span>
        <span className="ml-6 flex-shrink-0">
          {isOpen ? (
            <Minus className="h-5 w-5 text-primary-600" />
          ) : (
            <Plus className="h-5 w-5 text-slate-400 group-hover:text-primary-600" />
          )}
        </span>
      </button>
      {isOpen && (
        <div className="pb-6 pr-12">
          <p className="text-slate-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "How do you handle maintenance emergencies?",
      answer: "We operate a 24/7 emergency line. For urgent issues (leaks, heating failure, security risks), we dispatch approved contractors immediately without waiting for prior authorization (up to a pre-agreed limit). For non-urgent repairs, we obtain your approval first."
    },
    {
      question: "What are your management fees?",
      answer: "Our fees vary depending on the service level (Tenant Find vs. Fully Managed) and portfolio size. Typically, fully managed services range from 12-15% + VAT. We offer bespoke rates for portfolios of 5+ properties."
    },
    {
      question: "How do you vet potential tenants?",
      answer: "We use a professional third-party referencing agency. This includes a full credit check, employment verification, affordability calculation, and previous landlord references. We also conduct Right to Rent checks as legally required."
    },
    {
      question: "Do you offer guaranteed rent?",
      answer: "Yes, for qualifying properties in high-demand areas, we can offer a Guaranteed Rent scheme. This involves a corporate lease where we become your tenant for 3-5 years, guaranteeing payment regardless of whether the property is occupied."
    },
    {
      question: "How often do you inspect the property?",
      answer: "For long-term lets, we conduct an initial inspection after 3 months, and then every 6 months thereafter. You receive a detailed report with photos. For short-term serviced accommodation, our cleaning teams inspect the property between every guest turnover."
    },
    {
      question: "Can I use my own contractors?",
      answer: "Yes, provided they are insured and certified. However, most landlords prefer our vetted panel of contractors as we have negotiated volume rates and can guarantee the quality of their work."
    },
    {
      question: "What happens if a tenant stops paying?",
      answer: "If you are on our Rent Collection or Fully Managed service, we have an automated arrears chasing process. If payment is not received, we can facilitate Rent Guarantee Insurance claims (if policy taken) and guide you through the legal possession process."
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Frequently Asked Questions" 
          subtitle="Common queries from our landlord community."
        />

        <div className="bg-white shadow-sm rounded-lg border border-gray-100 px-6 sm:px-8 mt-10">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-12 text-center bg-primary-900 rounded-lg p-8 text-white">
          <h3 className="text-xl font-bold mb-3">Still have questions?</h3>
          <p className="text-primary-100 mb-6">Our team is happy to discuss your specific situation.</p>
          <Link
            to="/contact"
            className="inline-block bg-white text-primary-900 font-bold py-2 px-6 rounded hover:bg-gray-100 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;