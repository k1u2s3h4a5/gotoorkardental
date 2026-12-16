import React from 'react';
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Smile,
  ClipboardCheck,
  Layers,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US, CLINIC_IMAGES } from '../data/clinicData';

const ICON_MAP = {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Smile,
  ClipboardCheck,
  Layers,
  Users,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-semibold text-teal-700 mb-2">Patient-First Philosophy</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight text-balance">
                Why Patients Choose Gotoorkar Dental Clinic
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                From transparent treatment discussions to hygienic clinical standards, every detail
                is structured around your comfort and lasting oral health.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[260px]">
              <img
                src={CLINIC_IMAGES.dentistConsultation}
                alt="Friendly dentist consulting clearly with a patient at Gotoorkar Dental Clinic"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {WHY_CHOOSE_US.map((feature, index) => {
                const Icon = ICON_MAP[feature.iconName];
                return (
                  <div
                    key={feature.title}
                    className="py-5 sm:py-6 flex items-start gap-4 sm:gap-5 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-ice-50 border border-ice-200 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold text-teal-700 tabular-nums">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <h3 className="font-display text-lg font-semibold text-navy-900 leading-snug">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
