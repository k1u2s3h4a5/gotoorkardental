import React, { useEffect } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CLINIC_GALLERY, GalleryItem } from '../data/clinicData';

interface GallerySectionProps {
  activeItem: GalleryItem | null;
  onSelectItem: (item: GalleryItem | null) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ activeItem, onSelectItem }) => {
  const activeIndex = activeItem
    ? CLINIC_GALLERY.findIndex((item) => item.id === activeItem.id)
    : -1;

  const handlePrev = () => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + CLINIC_GALLERY.length) % CLINIC_GALLERY.length;
    onSelectItem(CLINIC_GALLERY[prevIdx]);
  };

  const handleNext = () => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % CLINIC_GALLERY.length;
    onSelectItem(CLINIC_GALLERY[nextIdx]);
  };

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectItem(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-ice-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-teal-700 mb-2">Inside Our Practice</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
            Clinic Gallery
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Explore our hygienic treatment rooms, reception lounge, digital diagnostics equipment,
            and patient-friendly clinical spaces. Click any photo to enlarge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CLINIC_GALLERY.map((item) => {
            const isWide = item.span === 'wide';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  isWide ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-navy-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-xs font-medium text-teal-300">{item.category}</p>
                  <p className="font-display text-base sm:text-lg font-semibold text-white mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => onSelectItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-navy-900 border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-teal-300">{activeItem.category}</p>
                <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectItem(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-navy-950/80 hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-navy-950/80 hover:bg-navy-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-300">
              <p>{activeItem.caption}</p>
              <span className="text-xs text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                {activeIndex + 1} / {CLINIC_GALLERY.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
