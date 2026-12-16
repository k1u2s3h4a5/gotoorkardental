import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  MessageCircle,
  Phone,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { CLINIC_INFO, DENTAL_SERVICES } from '../data/clinicData';

interface AppointmentSectionProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  date: string;
  time: string;
  patientType: 'First Visit' | 'Existing Patient';
  message: string;
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
  email?: string;
  service?: string;
  date?: string;
  time?: string;
}

const WEEKDAY_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 01:00 PM',
  '01:00 PM – 02:00 PM',
  '04:00 PM – 05:00 PM',
  '05:00 PM – 06:00 PM',
  '06:00 PM – 07:00 PM',
  '07:00 PM – 08:00 PM',
  '08:00 PM – 08:45 PM',
];

const SUNDAY_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '12:00 PM – 01:00 PM',
  '01:00 PM – 01:45 PM',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function validateIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

function formatNormalizedIndianMobile(raw: string): string {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  const digits = cleaned.slice(-10);
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({ preselectedService }) => {
  const todayIso = useMemo(() => getTodayIso(), []);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    mobile: '',
    email: '',
    service: preselectedService || DENTAL_SERVICES[0].name,
    date: todayIso,
    time: '',
    patientType: 'First Visit',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<FormValues | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedRequest(null);
    }
  }, [preselectedService]);

  const isSunday = useMemo(() => {
    if (!values.date) return false;
    const [y, m, d] = values.date.split('-').map(Number);
    const localDate = new Date(y, m - 1, d);
    return localDate.getDay() === 0;
  }, [values.date]);

  const availableTimeSlots = useMemo(
    () => (isSunday ? SUNDAY_SLOTS : WEEKDAY_SLOTS),
    [isSunday]
  );

  useEffect(() => {
    if (values.time && !availableTimeSlots.includes(values.time)) {
      setValues((prev) => ({ ...prev, time: '' }));
    }
  }, [availableTimeSlots, values.time]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter the patient’s full name.';
    }

    if (!form.mobile.trim()) {
      nextErrors.mobile = 'Please enter an Indian mobile number.';
    } else if (!validateIndianMobile(form.mobile)) {
      nextErrors.mobile =
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.service) {
      nextErrors.service = 'Please select a dental service.';
    }

    if (!form.date) {
      nextErrors.date = 'Please select a preferred appointment date.';
    } else if (form.date < todayIso) {
      nextErrors.date = 'Appointment date cannot be in the past.';
    }

    if (!form.time) {
      nextErrors.time = 'Please choose a preferred time slot.';
    }

    return nextErrors;
  };

  const buildWhatsAppUrl = (req: FormValues) => {
    const lines = [
      'Hello GOTOORKAR DENTAL CLINIC,',
      'I would like to request a dental appointment:',
      `• Patient Name: ${req.fullName.trim()}`,
      `• Mobile Number: ${formatNormalizedIndianMobile(req.mobile)}`,
      `• Email: ${req.email.trim()}`,
      `• Dental Service: ${req.service}`,
      `• Preferred Date: ${req.date}`,
      `• Preferred Time: ${req.time}`,
      `• Patient Status: ${req.patientType}`,
      req.message.trim() ? `• Dental Concern: ${req.message.trim()}` : null,
      '',
      'Please let me know once this appointment slot is confirmed.',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(lines)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedRequest({ ...values });
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setErrors({});
    setValues((prev) => ({
      ...prev,
      fullName: '',
      mobile: '',
      email: '',
      time: '',
      message: '',
    }));
  };

  return (
    <section id="appointment" className="py-16 sm:py-24 bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-teal-300 mb-2">
                Online Appointment Request
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Schedule Your Dental Visit
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Submit your preferred date, time, and treatment below. Our reception desk will
                review availability and reach out to confirm your slot.
              </p>
            </div>

            <div className="border-t border-white/15 pt-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">Clinic Hours</p>
                  <p className="text-sm text-slate-300 mt-0.5 tabular-nums">
                    Mon – Sat: 10:00 AM – 9:00 PM
                  </p>
                  <p className="text-sm text-slate-300 tabular-nums">
                    Sunday: 10:00 AM – 2:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Calendar className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Confirmation Policy
                  </p>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Online submissions are appointment requests. Final confirmation is shared by our
                    clinic team via call or WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-navy-900 border border-white/15 rounded-2xl p-6 space-y-4">
              <p className="font-display text-base font-semibold text-white">
                Need Urgent Dental Help or Quick WhatsApp Booking?
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-navy-900 bg-white hover:bg-ice-50 rounded-xl transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-teal-700" />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Gotoorkar Dental Clinic, I would like to request an appointment.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl">
              {submittedRequest ? (
                <div className="space-y-6" aria-live="polite">
                  <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 inline-block px-2.5 py-1 rounded-md mb-2">
                        Request Pending Clinic Confirmation
                      </p>
                      <h3 className="font-display text-2xl font-bold text-navy-900">
                        Appointment Request Received
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        Thank you, <span className="font-semibold">{submittedRequest.fullName}</span>.
                        This is an appointment request and is <strong>not yet confirmed</strong>{' '}
                        until our clinic team contacts you on{' '}
                        <span className="font-semibold tabular-nums">
                          {formatNormalizedIndianMobile(submittedRequest.mobile)}
                        </span>{' '}
                        to confirm your slot.
                      </p>
                    </div>
                  </div>

                  {/* Summary of submitted appointment details */}
                  <div className="bg-ice-50/80 border border-ice-200 rounded-xl p-5">
                    <h4 className="font-display text-sm font-bold text-navy-900 mb-3">
                      Submitted Request Details
                    </h4>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Patient Full Name</dt>
                        <dd className="font-semibold text-navy-900">{submittedRequest.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Mobile Number</dt>
                        <dd className="font-semibold text-navy-900 tabular-nums">
                          {formatNormalizedIndianMobile(submittedRequest.mobile)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Email Address</dt>
                        <dd className="font-semibold text-navy-900 break-all">
                          {submittedRequest.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Visit Type</dt>
                        <dd className="font-semibold text-navy-900">
                          {submittedRequest.patientType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Dental Service</dt>
                        <dd className="font-semibold text-teal-700">{submittedRequest.service}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Preferred Date & Time</dt>
                        <dd className="font-semibold text-navy-900 tabular-nums">
                          {submittedRequest.date} · {submittedRequest.time}
                        </dd>
                      </div>
                      {submittedRequest.message.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-slate-500">Additional Message / Concern</dt>
                          <dd className="text-slate-700 mt-0.5">{submittedRequest.message}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedRequest)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Details via WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                      Request an Appointment
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Fields marked with <span className="text-rose-600">*</span> are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Patient Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => {
                          setValues({ ...values, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-name' : undefined}
                        placeholder="e.g., Rahul Sharma"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.fullName ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="err-name"
                          className="mt-1.5 text-xs text-rose-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-mobile"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Mobile Number (India) <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="patient-mobile"
                        type="tel"
                        inputMode="tel"
                        required
                        value={values.mobile}
                        onChange={(e) => {
                          setValues({ ...values, mobile: e.target.value });
                          if (errors.mobile) setErrors({ ...errors, mobile: undefined });
                        }}
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? 'err-mobile' : undefined}
                        placeholder="e.g., 9876543210 or +91 9876543210"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.mobile ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.mobile && (
                        <p
                          id="err-mobile"
                          className="mt-1.5 text-xs text-rose-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Email Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="patient-email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        placeholder="e.g., name@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.email ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="err-email"
                          className="mt-1.5 text-xs text-rose-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dental-service"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Select Dental Service <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="dental-service"
                        required
                        value={values.service}
                        onChange={(e) => {
                          setValues({ ...values, service: e.target.value });
                          if (errors.service) setErrors({ ...errors, service: undefined });
                        }}
                        aria-invalid={Boolean(errors.service)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                      >
                        {DENTAL_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.number}. {svc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="appointment-date"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Preferred Appointment Date <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="appointment-date"
                        type="date"
                        required
                        min={todayIso}
                        value={values.date}
                        onChange={(e) => {
                          setValues({ ...values, date: e.target.value });
                          if (errors.date) setErrors({ ...errors, date: undefined });
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'err-date' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.date ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {isSunday && (
                        <p className="mt-1.5 text-xs text-teal-700 font-medium">
                          Sunday clinic hours: 10:00 AM – 2:00 PM
                        </p>
                      )}
                      {errors.date && (
                        <p
                          id="err-date"
                          className="mt-1.5 text-xs text-rose-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="appointment-time"
                        className="block text-sm font-semibold text-navy-900 mb-1.5"
                      >
                        Preferred Appointment Time <span className="text-rose-600">*</span>
                      </label>
                      <select
                        id="appointment-time"
                        required
                        value={values.time}
                        onChange={(e) => {
                          setValues({ ...values, time: e.target.value });
                          if (errors.time) setErrors({ ...errors, time: undefined });
                        }}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'err-time' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-white text-navy-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600 ${
                          errors.time ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      >
                        <option value="">Choose a preferred time slot</option>
                        {availableTimeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p
                          id="err-time"
                          className="mt-1.5 text-xs text-rose-600 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-navy-900 mb-2">
                      First Visit or Existing Patient <span className="text-rose-600">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {(['First Visit', 'Existing Patient'] as const).map((type) => {
                        const selected = values.patientType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setValues({ ...values, patientType: type })}
                            aria-pressed={selected}
                            className={`py-2.5 px-4 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-navy-900 text-white border-navy-900'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-navy-900'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-message"
                      className="block text-sm font-semibold text-navy-900 mb-1.5"
                    >
                      Additional Message / Dental Problem
                    </label>
                    <textarea
                      id="patient-message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      placeholder="Briefly describe any toothache, sensitivity, or specific request (optional)"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 text-base font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                    >
                      Submit Appointment Request
                    </button>
                    <p className="text-xs text-center text-slate-500">
                      Submitting sends an appointment request—our clinic team will contact you to
                      confirm availability.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
