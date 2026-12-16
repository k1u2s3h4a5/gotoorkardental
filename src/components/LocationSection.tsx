import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  InfoWindow,
  Pin,
  useMapsLibrary,
  useApiLoadingStatus,
  useAdvancedMarkerRef,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  Accessibility,
  Bath,
  CalendarCheck,
  SmartphoneNfc,
  ExternalLink,
} from 'lucide-react';
import { CLINIC_FACILITIES, CLINIC_INFO, OPENING_HOURS } from '../data/clinicData';

const FACILITY_ICONS = {
  Accessibility,
  Bath,
  CalendarCheck,
  SmartphoneNfc,
};

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
}

interface PlacesSearchResponse {
  places?: Array<{
    displayName?: string;
    formattedAddress?: string;
    location?: {
      lat: () => number;
      lng: () => number;
    };
  }>;
}

function ClinicInteractiveMap() {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [clinicPlace, setClinicPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const inFlightRef = useRef(false);
  const lastQueriedRef = useRef(false);

  useEffect(() => {
    if (!placesLib || lastQueriedRef.current || inFlightRef.current) return;
    inFlightRef.current = true;
    let cancelled = false;

    const queryText =
      'Gotoorkar Dental Clinic, Khokadpura, Chhatrapati Sambhajinagar, Maharashtra 431001';

    placesLib.Place.searchByText({
      textQuery: queryText,
      fields: ['displayName', 'formattedAddress', 'location'],
      region: 'IN',
    })
      .then((res: PlacesSearchResponse) => {
        if (cancelled) return;
        lastQueriedRef.current = true;
        const first = res.places?.[0];
        if (first?.location) {
          setClinicPlace({
            lat: first.location.lat(),
            lng: first.location.lng(),
            displayName: first.displayName || CLINIC_INFO.name,
            formattedAddress: first.formattedAddress || CLINIC_INFO.address,
          });
        } else {
          setLookupError('Location coordinates unavailable. Use Get Directions below.');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastQueriedRef.current = true;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Interactive map is temporarily unavailable. Use Get Directions below.');
      })
      .finally(() => {
        inFlightRef.current = false;
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    lookupError
  ) {
    return (
      <div className="w-full h-full min-h-[360px] bg-ice-50 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 rounded-2xl bg-navy-900 text-white flex items-center justify-center mb-4">
          <MapPin className="w-6 h-6" />
        </div>
        <p className="font-display text-lg font-bold text-navy-900">{CLINIC_INFO.name}</p>
        <p className="mt-2 text-sm text-slate-600 max-w-md leading-relaxed">
          {CLINIC_INFO.address}
        </p>
        <a
          href={CLINIC_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  if (!clinicPlace) {
    return (
      <div className="w-full h-full min-h-[360px] bg-ice-50 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-teal-600 border-t-transparent animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">
          Loading Gotoorkar Dental Clinic map location...
        </p>
      </div>
    );
  }

  return (
    <GoogleMap
      defaultCenter={{ lat: clinicPlace.lat, lng: clinicPlace.lng }}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      gestureHandling="cooperative"
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: clinicPlace.lat, lng: clinicPlace.lng }}
        title={clinicPlace.displayName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#0D9488" borderColor="#0B1F3A" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 max-w-[230px]">
            <p className="font-display text-sm font-bold text-navy-900">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              101, Aushadhi Bhawan, Gomtesh Market, Khokadpura, Chhatrapati Sambhajinagar
            </p>
            <a
              href={CLINIC_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-teal-700 hover:underline"
            >
              Get Directions
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export const LocationSection: React.FC = () => {
  const todayName = useMemo(
    () => new Date().toLocaleDateString('en-US', { weekday: 'long' }),
    []
  );

  const whatsappHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gotoorkar Dental Clinic, I need clinic directions or appointment details.'
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Location, Contact & Embedded Google Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-teal-700 mb-2">
                Visit Us in Chhatrapati Sambhajinagar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
                Clinic Location & Contact
              </h2>

              <div className="mt-6 space-y-5 border-t border-slate-200 pt-6">
                <div>
                  <p className="font-display text-base font-bold text-navy-900">
                    {CLINIC_INFO.name}
                  </p>
                  <div className="mt-2 flex items-start gap-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                    <address className="not-italic">{CLINIC_INFO.address}</address>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-700 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-display text-lg font-bold text-navy-900 hover:text-teal-700 tabular-nums transition-colors"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-xl transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={CLINIC_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-navy-900 bg-ice-50 hover:bg-ice-100 border border-ice-200 rounded-xl transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-teal-700" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full h-[380px] sm:h-[440px] lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              {MAPS_API_KEY ? (
                <APIProvider apiKey={MAPS_API_KEY} language="en" region="IN">
                  <ClinicInteractiveMap />
                </APIProvider>
              ) : (
                <div className="w-full h-full bg-ice-50 flex flex-col items-center justify-center p-8 text-center">
                  <MapPin className="w-8 h-8 text-teal-700 mb-3" />
                  <p className="font-display text-lg font-bold text-navy-900">
                    {CLINIC_INFO.name}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600 max-w-md">{CLINIC_INFO.address}</p>
                  <a
                    href={CLINIC_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 rounded-xl"
                  >
                    Get Directions
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Opening Hours & Clinic Facilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-4 border-t border-slate-200">
          {/* Opening Hours */}
          <div className="lg:col-span-6 bg-ice-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-navy-900 text-white flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                  Clinic Opening Hours
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Open all 7 days of the week
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {OPENING_HOURS.map((row) => {
                const isToday = row.day === todayName;
                return (
                  <div
                    key={row.day}
                    className={`py-3 flex items-center justify-between gap-4 text-sm sm:text-base ${
                      isToday ? 'font-bold text-navy-900' : 'text-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {row.day}
                      {isToday && (
                        <span className="text-xs font-semibold text-teal-700">· Today</span>
                      )}
                    </span>
                    <span
                      className={`tabular-nums ${
                        row.isShort ? 'text-teal-700 font-semibold' : ''
                      }`}
                    >
                      {row.hours}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clinic Facilities */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="mb-6">
              <p className="text-sm font-semibold text-teal-700 mb-1.5">Accessibility & Comfort</p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Clinic Facilities
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Thoughtful amenities to make your visit convenient, accessible, and smooth.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {CLINIC_FACILITIES.map((facility) => {
                const Icon = FACILITY_ICONS[facility.iconName];
                return (
                  <div
                    key={facility.title}
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:border-ice-200 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-ice-50 text-teal-700 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-navy-900 leading-snug">
                        {facility.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {facility.detail}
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
