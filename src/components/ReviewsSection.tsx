import React from 'react';
import { Star, ExternalLink, Quote } from 'lucide-react';
import { CLINIC_INFO, PATIENT_REVIEWS } from '../data/clinicData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-semibold text-teal-700 mb-2">Patient Feedback</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
              What Our Patients Say
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm sm:text-base text-slate-700">
              <div className="inline-flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-500" />
                ))}
              </div>
              <span className="font-display font-bold text-navy-900 tabular-nums">
                {CLINIC_INFO.googleRating}/5 Google Rating
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-slate-600 tabular-nums">
                {CLINIC_INFO.reviewCount} Reviews
              </span>
            </div>
          </div>

          <a
            href={CLINIC_INFO.googleReviewsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-navy-900 bg-ice-50 hover:bg-ice-100 border border-ice-200 rounded-xl transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            View Google Reviews
            <ExternalLink className="w-4 h-4 text-teal-700" />
          </a>
        </div>

        {/* 7 Authentic Patient Feedback Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PATIENT_REVIEWS.map((review, index) => (
            <article
              key={review.name}
              className={`bg-ice-50/50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between ${
                index === 6 ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-ice-200" aria-hidden="true" />
                </div>

                <p className="text-xs font-semibold text-teal-700 mb-2">{review.theme}</p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div
                className={`pt-4 border-t border-slate-200/80 ${
                  index === 6 ? 'mt-5 lg:mt-0 lg:pt-0 lg:border-t-0 lg:border-l lg:pl-8 shrink-0' : 'mt-5'
                }`}
              >
                <p className="font-display text-sm font-bold text-navy-900">{review.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">Patient · Gotoorkar Dental Clinic</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
