import React, { useState } from 'react';
import { CLINIC_IMAGES, GalleryItem, CLINIC_GALLERY } from '../data/clinicData';

interface AboutSectionProps {
  onInspectImage: (item: GalleryItem) => void;
}

const ABOUT_PHOTOS = [
  {
    id: 'about-interior',
    title: 'Modern Dental Clinic Interior',
    subtitle: 'Bright, calm treatment room',
    src: CLINIC_IMAGES.heroClinic,
    galleryMatchId: 'gallery-interior',
  },
  {
    id: 'about-treatment',
    title: 'Dental Treatment Room',
    subtitle: 'Ergonomic chair & clean operatory',
    src: CLINIC_IMAGES.operatoryEquipment,
    galleryMatchId: 'gallery-equipment',
  },
  {
    id: 'about-consultation',
    title: 'Dentist Consulting With a Patient',
    subtitle: 'Clear explanation of options',
    src: CLINIC_IMAGES.dentistConsultation,
    galleryMatchId: 'gallery-consultation',
  },
  {
    id: 'about-equipment',
    title: 'Modern Dental Equipment',
    subtitle: 'Digital imaging & diagnostics',
    src: CLINIC_IMAGES.dentalXrayLab,
    galleryMatchId: 'gallery-xray',
  },
  {
    id: 'about-reception',
    title: 'Dental Clinic Reception',
    subtitle: 'Warm, organized patient lounge',
    src: CLINIC_IMAGES.clinicReception,
    galleryMatchId: 'gallery-reception',
  },
];

const ABOUT_BANNER_PHOTO =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_7.38.16_PM_1__f65d7cd9.jpeg';

export const AboutSection: React.FC<AboutSectionProps> = ({ onInspectImage }) => {
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  const handlePhotoClick = (galleryMatchId: string) => {
    const match = CLINIC_GALLERY.find((g) => g.id === galleryMatchId);
    if (match) {
      onInspectImage(match);
    }
  };

  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl mb-12 border border-sky-200/80 bg-gradient-to-br from-cyan-100 via-sky-100 to-blue-100 flex flex-col lg:block lg:min-h-[520px] xl:min-h-[580px]">
          {!bannerImgFailed && (
            <>
              <img
                src={ABOUT_BANNER_PHOTO}
                alt="Dentist at Gotoorkar Dental Clinic inside a bright modern dental clinic"
                referrerPolicy="no-referrer"
                onError={() => setBannerImgFailed(true)}
                className="w-full h-[360px] sm:h-[500px] md:h-[580px] object-cover object-top lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] lg:h-full"
              />
              <div
                aria-hidden="true"
                className="lg:hidden relative -mt-14 h-14 w-full pointer-events-none bg-gradient-to-t from-sky-50 to-transparent"
              />
            </>
          )}

          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,#cffafe_0%,#dbeafe_22%,#f0f9ff_46.5%,rgba(240,249,255,0.88)_50.5%,rgba(240,249,255,0)_57.5%)]"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -top-24 -left-20 w-72 h-72 rounded-full bg-teal-300/25 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -bottom-24 left-[20%] w-72 h-72 rounded-full bg-blue-400/20 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 px-6 pb-8 pt-2 sm:px-10 sm:pb-10 lg:px-10 lg:py-16 xl:px-14 xl:py-20 bg-gradient-to-b from-sky-50 via-cyan-50/80 to-blue-100/90 lg:bg-none lg:max-w-[50%] xl:max-w-[49%] lg:min-h-[520px] xl:min-h-[580px] flex flex-col justify-center">
            <p className="text-sm font-semibold text-teal-800 mb-3">
              Our Clinic · Chhatrapati Sambhajinagar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl xl:text-[2.65rem] font-bold text-navy-900 tracking-tight leading-[1.12] text-balance">
              About Gotoorkar Dental Clinic
            </h2>
            <p className="mt-5 text-base sm:text-lg text-slate-800 leading-relaxed">
              Gotoorkar Dental Clinic is dedicated to providing comprehensive dental care in a
              comfortable, hygienic and patient-friendly environment. Our focus is on quality
              dental treatments, modern techniques and personalized patient care. We aim to make
              every dental visit comfortable and help patients achieve healthy, confident smiles.
            </p>
          </div>
        </div>

        {/* 5-photo asymmetric gallery showcase */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
          {ABOUT_PHOTOS.map((photo, index) => {
            const colSpan = index < 2 ? 'md:col-span-3 aspect-[16/10]' : 'md:col-span-2 aspect-[4/3]';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => handlePhotoClick(photo.galleryMatchId)}
                className={`group relative overflow-hidden rounded-2xl bg-ice-50 border border-slate-200/80 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${colSpan}`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-base sm:text-lg font-semibold text-white leading-snug">
                    {photo.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 mt-0.5">{photo.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
