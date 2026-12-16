import React, { useState } from 'react';
import { Calendar, Phone, MessageCircle, Star, ShieldCheck, HeartHandshake } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const HERO_CLINIC_PHOTO =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.38.17_PM_1__cb7764a2.jpeg';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gotoorkar Dental Clinic, I would like to inquire about booking a dental appointment.'
  )}`;

  return (
    <section id="top" className="relative bg-navy-950 overflow-hidden">
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-center">
        {!heroImgFailed && (
          <img
            src={HERO_CLINIC_PHOTO}
            alt="Gotoorkar Dental Clinic interior and treatment room in Chhatrapati Sambhajinagar"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-[68%_52%] lg:object-[center_52%]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-navy-950/60 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(6,21,41,0.92)_0%,rgba(11,31,58,0.84)_50%,rgba(11,31,58,0.58)_62%,rgba(11,31,58,0.08)_76%,rgba(11,31,58,0)_86%)] xl:bg-[linear-gradient(90deg,rgba(6,21,41,0.92)_0%,rgba(11,31,58,0.84)_42%,rgba(11,31,58,0.58)_52%,rgba(11,31,58,0.08)_64%,rgba(11,31,58,0)_74%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-300 tracking-wide mb-3">
              Gotoorkar Dental Clinic · Chhatrapati Sambhajinagar
            </p>

            <h1 className="font-display font-bold text-white tracking-tight text-balance leading-[1.1] text-[clamp(2.25rem,4.2vw,3.75rem)]">
              Your Smile Deserves the Best Dental Care
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Experience advanced dental treatments with gentle care, modern technology and a
              personalized approach at Gotoorkar Dental Clinic.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-xl shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                Book an Appointment
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-navy-900 bg-white hover:bg-ice-50 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <Phone className="w-4 h-4 shrink-0 text-teal-700" />
                Call Now
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/12 hover:bg-white/20 border border-white/25 backdrop-blur-sm rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-teal-300" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-item trust strip immediately below hero split */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="py-5 sm:px-6 first:sm:pl-0 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-ice-50 text-amber-500 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-navy-900 tabular-nums leading-tight">
                  {CLINIC_INFO.googleRating} Star Rating
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Rated on Google</p>
              </div>
            </div>

            <div className="py-5 sm:px-6 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-ice-50 text-teal-700 flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-navy-900 tabular-nums leading-tight">
                  {CLINIC_INFO.reviewCount} Google Reviews
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Trusted local patient feedback</p>
              </div>
            </div>

            <div className="py-5 sm:px-6 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-ice-50 text-navy-900 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-navy-900 leading-tight">
                  Professional Dental Care
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Comprehensive 21-service suite</p>
              </div>
            </div>

            <div className="py-5 sm:px-6 last:sm:pr-0 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-ice-50 text-teal-700 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-navy-900 leading-tight">
                  Patient-Friendly Environment
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Calm, hygienic & welcoming</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
