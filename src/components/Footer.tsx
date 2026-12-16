import React from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { ToothLogo } from './ToothLogo';
import { CLINIC_INFO, DENTAL_SERVICES, DentalService } from '../data/clinicData';

interface FooterProps {
  onSelectServiceModal: (service: DentalService) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectServiceModal }) => {
  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gotoorkar Dental Clinic, I would like to book an appointment.'
  )}`;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-4 space-y-5">
            <ToothLogo inverted />
            <p className="text-sm text-slate-300 leading-relaxed">
              Dedicated to quality dental treatments, modern clinical techniques, and gentle,
              patient-friendly care in Chhatrapati Sambhajinagar.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                <address className="not-italic text-slate-300 leading-relaxed">
                  {CLINIC_INFO.address}
                </address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-white hover:text-teal-300 tabular-nums transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-300 tabular-nums">
                  <p>Mon – Sat: 10:00 AM – 9:00 PM</p>
                  <p>Sunday: 10:00 AM – 2:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-navy-900 bg-white hover:bg-ice-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-teal-700" />
                Call Now
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#top' },
                { label: 'About Clinic', href: '#about' },
                { label: 'Dental Services', href: '#services' },
                { label: 'Book Appointment', href: '#appointment' },
                { label: 'Patient Reviews', href: '#reviews' },
                { label: 'Clinic Gallery', href: '#gallery' },
                { label: 'Location & Hours', href: '#contact' },
                { label: 'FAQs', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-teal-300 transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All 21 Dental Services */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              All Dental Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
              {DENTAL_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceModal(service)}
                    className="text-left text-slate-300 hover:text-teal-300 transition-colors cursor-pointer"
                  >
                    <span className="tabular-nums text-slate-500 mr-1.5">{service.number}.</span>
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>Chhatrapati Sambhajinagar, Maharashtra 431001</p>
        </div>
      </div>
    </footer>
  );
};
