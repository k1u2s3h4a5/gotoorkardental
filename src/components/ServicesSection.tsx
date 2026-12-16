import React, { useMemo, useState, useEffect } from 'react';
import { Search, ArrowRight, CheckCircle2, X, Calendar } from 'lucide-react';
import {
  DENTAL_SERVICES,
  DentalService,
  SERVICE_CATEGORIES,
  ServiceCategory,
} from '../data/clinicData';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
  activeModalService: DentalService | null;
  onOpenServiceModal: (service: DentalService | null) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBooking,
  activeModalService,
  onOpenServiceModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All Services');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!activeModalService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenServiceModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalService, onOpenServiceModal]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DENTAL_SERVICES.filter((service) => {
      const matchesCat =
        selectedCategory === 'All Services' || service.category === selectedCategory;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="services" className="py-16 sm:py-24 bg-ice-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-teal-700 mb-2">
              Comprehensive Dental Care · 21 Treatments
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight text-balance">
              Our Dental Services
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every treatment is planned around patient comfort, strict hygiene, and clear guidance
              from consultation through recovery.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              Search dental services
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any of our 21 treatments..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter dental services by category"
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  isActive
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-navy-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Service Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-semibold text-navy-900">
              No matching treatments found
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search or selecting &ldquo;All Services&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Services');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer"
            >
              Show All 21 Services
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col hover:shadow-md hover:border-ice-200 transition-all duration-200"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100">
                  <ServiceVisual service={service} />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                    <span className="tabular-nums font-semibold text-teal-700">
                      {service.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-navy-900 leading-snug">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenServiceModal(service)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-navy-900 bg-ice-50 hover:bg-ice-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                    >
                      Learn More
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForBooking(service.name)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-navy-900 hover:bg-teal-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                    >
                      Book Appointment
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/65 backdrop-blur-sm"
          onClick={() => onOpenServiceModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-ice-50 shrink-0">
              <ServiceVisual service={activeModalService} />
              <button
                type="button"
                onClick={() => onOpenServiceModal(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-navy-900 hover:bg-white shadow-sm flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-1.5">
                <span className="tabular-nums font-semibold text-teal-700">
                  {activeModalService.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeModalService.category}</span>
              </div>

              <h3
                id="service-modal-title"
                className="font-display text-2xl font-bold text-navy-900 leading-tight"
              >
                {activeModalService.name}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeModalService.overview}
              </p>

              <div className="mt-5 pt-5 border-t border-slate-200">
                <p className="text-sm font-semibold text-navy-900 mb-3">What to Expect</p>
                <ul className="space-y-2.5">
                  {activeModalService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const name = activeModalService.name;
                    onOpenServiceModal(null);
                    onSelectServiceForBooking(name);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment for This Service
                </button>
                <button
                  type="button"
                  onClick={() => onOpenServiceModal(null)}
                  className="px-5 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
