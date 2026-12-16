import { useCallback, useEffect, useState } from 'react';
import { DENTAL_SERVICES, DentalService, GalleryItem } from './data/clinicData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AppointmentSection } from './components/AppointmentSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string>(
    DENTAL_SERVICES[0].name
  );
  const [activeModalService, setActiveModalService] = useState<DentalService | null>(null);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const scrollToAppointment = useCallback(() => {
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('patient-name');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 450);
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (serviceName: string) => {
      setSelectedServiceForBooking(serviceName);
      scrollToAppointment();
    },
    [scrollToAppointment]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header onBookClick={scrollToAppointment} />

      <main className="flex-1">
        <Hero onBookClick={scrollToAppointment} />
        <AboutSection onInspectImage={setActiveGalleryItem} />
        <ServicesSection
          onSelectServiceForBooking={handleSelectServiceForBooking}
          activeModalService={activeModalService}
          onOpenServiceModal={setActiveModalService}
        />
        <WhyChooseUs />
        <AppointmentSection preselectedService={selectedServiceForBooking} />
        <ReviewsSection />
        <GallerySection activeItem={activeGalleryItem} onSelectItem={setActiveGalleryItem} />
        <LocationSection />
        <FaqSection />
      </main>

      <Footer onSelectServiceModal={setActiveModalService} />
    </div>
  );
}
