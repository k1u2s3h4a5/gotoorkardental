export type ServiceCategory =
  | 'All Services'
  | 'Preventive & Diagnostic'
  | 'Restorative & Endodontics'
  | 'Cosmetic & Smile Design'
  | 'Surgical & Prosthetics'
  | 'Pediatric & Specialized';

export type ServiceVisualKey =
  | 'photo-checkup'
  | 'photo-cosmetic'
  | 'photo-laser'
  | 'photo-xray'
  | 'photo-booking'
  | 'svg-bonding'
  | 'svg-implants'
  | 'svg-dentures'
  | 'svg-emergency'
  | 'svg-extractions'
  | 'svg-fillings'
  | 'svg-mouthguards'
  | 'svg-surgery'
  | 'svg-paediatric'
  | 'svg-rootcanal'
  | 'svg-cleaning'
  | 'svg-reshaping'
  | 'svg-whitening'
  | 'svg-veneers'
  | 'svg-prosthesis'
  | 'svg-smiledesign';

export interface DentalService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All Services'>;
  shortDescription: string;
  overview: string;
  highlights: string[];
  visualKey: ServiceVisualKey;
  imageSrc?: string;
  imageAlt: string;
}

export const CLINIC_INFO = {
  name: 'GOTOORKAR DENTAL CLINIC',
  shortName: 'Gotoorkar Dental Clinic',
  phoneDisplay: '09172264656',
  phoneHref: 'tel:09172264656',
  whatsappNumber: '919172264656',
  address:
    'First Floor, 101, Aushadhi Bhawan, Besides New Gulmandi Road, Above Big Store, Gomtesh Market, Khokadpura, Chhatrapati Sambhajinagar, Maharashtra 431001.',
  city: 'Chhatrapati Sambhajinagar, Maharashtra',
  googleRating: '5.0',
  reviewCount: '300',
  googleReviewsSearchUrl:
    'https://www.google.com/search?q=Gotoorkar+Dental+Clinic+Chhatrapati+Sambhajinagar+reviews',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Gotoorkar+Dental+Clinic,+First+Floor,+101,+Aushadhi+Bhawan,+Gomtesh+Market,+Khokadpura,+Chhatrapati+Sambhajinagar,+Maharashtra+431001',
};

export const CLINIC_IMAGES = {
  heroClinic: '/src/assets/images/hero_dental_clinic_1797323112438.jpg',
  dentistConsultation: '/src/assets/images/about_dentist_consultation_1797323112849.jpg',
  clinicReception: '/src/assets/images/about_clinic_reception_1797323113348.jpg',
  cosmeticSmile: '/src/assets/images/service_smile_cosmetic_1797323115749.jpg',
  operatoryEquipment: '/src/assets/images/service_equipment_operatory_1797323114823.jpg',
  dentalXrayLab: '/src/assets/images/service_dental_xray_lab_1797323113600.jpg',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All Services',
  'Preventive & Diagnostic',
  'Restorative & Endodontics',
  'Cosmetic & Smile Design',
  'Surgical & Prosthetics',
  'Pediatric & Specialized',
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'dental-check-ups',
    number: '01',
    name: 'Dental Check-ups',
    category: 'Preventive & Diagnostic',
    shortDescription:
      'Thorough oral examinations to detect early cavities, gum concerns, and bite alignment issues before they progress.',
    overview:
      'Routine dental check-ups help maintain long-term oral health through careful evaluation of teeth, gums, and soft tissues, paired with clear explanations of every finding.',
    highlights: [
      'Complete tooth-by-tooth and gum health inspection',
      'Clear discussion of findings and preventive care plan',
      'Early detection to minimize complex future procedures',
    ],
    visualKey: 'photo-checkup',
    imageSrc: CLINIC_IMAGES.dentistConsultation,
    imageAlt: 'Dentist consulting with a patient during a routine dental check-up',
  },
  {
    id: 'dental-bonding',
    number: '02',
    name: 'Dental Bonding',
    category: 'Cosmetic & Smile Design',
    shortDescription:
      'Tooth-colored composite resin artistry to gently repair chipped edges, minor gaps, and surface imperfections.',
    overview:
      'Dental bonding uses shade-matched composite resin sculpted directly onto the tooth surface to restore natural contour and symmetry comfortably in a single visit.',
    highlights: [
      'Conservative approach preserving natural tooth enamel',
      'Custom shade matching for seamless aesthetic blending',
      'Ideal for small chips, hairline cracks, and minor gaps',
    ],
    visualKey: 'svg-bonding',
    imageAlt: 'Clinical illustration of tooth-colored composite dental bonding restoration',
  },
  {
    id: 'cosmetic-dentistry',
    number: '03',
    name: 'Cosmetic Dentistry',
    category: 'Cosmetic & Smile Design',
    shortDescription:
      'Personalized aesthetic treatments crafted to harmonize tooth shade, proportion, and overall smile confidence.',
    overview:
      'Our cosmetic dentistry solutions combine modern restorative materials with conservative techniques to enhance the natural brightness and balance of your smile.',
    highlights: [
      'Individualized aesthetic assessment based on facial balance',
      'Natural-looking ceramic and composite options',
      'Step-by-step guidance through treatment choices',
    ],
    visualKey: 'photo-cosmetic',
    imageSrc: CLINIC_IMAGES.cosmeticSmile,
    imageAlt: 'Confident patient displaying a healthy natural smile after cosmetic dental care',
  },
  {
    id: 'dental-implants',
    number: '04',
    name: 'Dental Implants',
    category: 'Surgical & Prosthetics',
    shortDescription:
      'Biocompatible titanium tooth root replacements designed for stable, natural-feeling chewing and aesthetics.',
    overview:
      'Dental implants replace missing teeth from root to crown, supporting jawbone stability and restoring comfortable speaking and biting without affecting neighboring teeth.',
    highlights: [
      'Diagnostic planning with digital dental imaging',
      'Stable, fixed replacement for single or multiple missing teeth',
      'Natural crown integration tailored to your bite',
    ],
    visualKey: 'svg-implants',
    imageAlt: 'Clinical anatomical diagram of a dental implant fixture, abutment, and crown',
  },
  {
    id: 'dentures-bridges',
    number: '05',
    name: 'Dentures & Bridges',
    category: 'Surgical & Prosthetics',
    shortDescription:
      'Custom-fitted fixed bridges and comfortable removable dentures to restore complete function and facial support.',
    overview:
      'Whether replacing one tooth or a full arch, our precision-fabricated bridges and dentures are tailored for secure fit, clear speech, and everyday comfort.',
    highlights: [
      'Precision impressions for comfortable, well-balanced fit',
      'Fixed dental bridges and partial or full denture options',
      'Follow-up adjustments to ensure lasting wearability',
    ],
    visualKey: 'svg-dentures',
    imageAlt: 'Clinical dental illustration of custom dentures and fixed dental bridge restoration',
  },
  {
    id: 'emergency-dental-care',
    number: '06',
    name: 'Emergency Dental Care',
    category: 'Preventive & Diagnostic',
    shortDescription:
      'Prompt attention for sudden toothaches, swelling, knocked-out or fractured teeth, and urgent dental discomfort.',
    overview:
      'Dental pain or trauma needs timely relief. We prioritize urgent dental concerns to diagnose the root cause quickly and stabilize your comfort safely.',
    highlights: [
      'Rapid pain relief and diagnostic assessment',
      'Care for broken fillings, abscesses, and dental trauma',
      'Direct phone and WhatsApp coordination for urgent visits',
    ],
    visualKey: 'svg-emergency',
    imageAlt: 'Illustration representing prompt emergency dental care and tooth relief',
  },
  {
    id: 'tooth-extractions',
    number: '07',
    name: 'Tooth Extractions',
    category: 'Surgical & Prosthetics',
    shortDescription:
      'Gentle, carefully cushioned extractions—including impacted wisdom teeth—focused on patient comfort and smooth healing.',
    overview:
      'When a severely damaged or impacted wisdom tooth cannot be saved, we perform atraumatic extractions with effective local anesthesia and clear post-care guidance.',
    highlights: [
      'Gentle technique for simple and wisdom tooth extractions',
      'Effective numbing protocols for a calm experience',
      'Detailed recovery instructions for clean healing',
    ],
    visualKey: 'svg-extractions',
    imageAlt: 'Clinical illustration of gentle tooth extraction and root preservation care',
  },
  {
    id: 'fillings-sealants',
    number: '08',
    name: 'Fillings & Sealants',
    category: 'Restorative & Endodontics',
    shortDescription:
      'Tooth-colored composite fillings and protective pit-and-fissure sealants to stop decay and shield enamel.',
    overview:
      'We restore decayed teeth with mercury-free, tooth-colored fillings and apply preventive sealants to deep molar grooves to help protect against future cavities.',
    highlights: [
      'Natural shade-matched composite restorations',
      'Protective sealants for cavity-prone molars',
      'Comfortable, minimal-removal cavity care',
    ],
    visualKey: 'svg-fillings',
    imageAlt: 'Clinical illustration of tooth-colored dental filling and protective enamel sealant',
  },
  {
    id: 'laser-dentistry',
    number: '09',
    name: 'Laser Dentistry',
    category: 'Pediatric & Specialized',
    shortDescription:
      'Modern soft-tissue and clinical laser applications offering precise treatment, minimal bleeding, and faster recovery.',
    overview:
      'Dental laser technology supports gentle gum contouring, periodontal disinfection, and soft-tissue procedures with reduced vibration and heightened patient comfort.',
    highlights: [
      'Minimally invasive precision on soft oral tissues',
      'Reduced discomfort and clean post-procedure healing',
      'Modern clinical equipment operated under strict hygiene',
    ],
    visualKey: 'photo-laser',
    imageSrc: CLINIC_IMAGES.operatoryEquipment,
    imageAlt: 'Modern dental operatory equipment and precision clinical instruments',
  },
  {
    id: 'mouth-guards',
    number: '10',
    name: 'Mouth Guards',
    category: 'Pediatric & Specialized',
    shortDescription:
      'Custom-molded sports mouth guards and night guards to protect teeth from impact trauma and nighttime grinding.',
    overview:
      'Unlike bulky store-bought trays, custom clinic-fitted guards distribute bite forces evenly, safeguard enamel from bruxism, and stay comfortable while breathing or sleeping.',
    highlights: [
      'Tailored fit from accurate dental arch impressions',
      'Night guards for jaw clenching and teeth grinding relief',
      'Impact-absorbing sports guards for adults and teens',
    ],
    visualKey: 'svg-mouthguards',
    imageAlt: 'Illustration of custom-fitted protective dental mouth guard and night guard',
  },
  {
    id: 'online-dentist-booking',
    number: '11',
    name: 'Online Dentist Booking',
    category: 'Preventive & Diagnostic',
    shortDescription:
      'Convenient online appointment requests and WhatsApp scheduling so you can plan your clinic visit smoothly.',
    overview:
      'Reserve your preferred date, time slot, and treatment focus online or via WhatsApp. Our reception team follows up promptly to confirm your visit.',
    highlights: [
      'Select your preferred treatment, date, and time online',
      'Instant WhatsApp appointment request integration',
      'Clear scheduling confirmation from clinic staff',
    ],
    visualKey: 'photo-booking',
    imageSrc: CLINIC_IMAGES.clinicReception,
    imageAlt: 'Gotoorkar Dental Clinic modern reception desk for smooth patient scheduling',
  },
  {
    id: 'oral-surgery',
    number: '12',
    name: 'Oral Surgery',
    category: 'Surgical & Prosthetics',
    shortDescription:
      'Safe minor oral surgical care including complex extractions, cyst management, and pre-prosthetic preparation.',
    overview:
      'Performed in a sterile, calm operatory, our minor oral surgical procedures emphasize thorough diagnostic planning, gentle anesthesia, and attentive follow-up.',
    highlights: [
      'Strict sterilization and surgical hygiene standards',
      'Impacted tooth removal and soft-tissue surgical care',
      'Clear pre- and post-operative patient communication',
    ],
    visualKey: 'svg-surgery',
    imageAlt: 'Clinical illustration of precision oral surgery and sterile surgical planning',
  },
  {
    id: 'paediatric-dentistry',
    number: '13',
    name: 'Paediatric Dentistry',
    category: 'Pediatric & Specialized',
    shortDescription:
      'Warm, reassuring dental check-ups, fluoride care, and cavity prevention tailored especially for children.',
    overview:
      'Building positive dental habits early makes all the difference. We care for young smiles patiently with age-appropriate explanations and gentle techniques.',
    highlights: [
      'Calm, child-friendly approach to ease dental anxiety',
      'Preventive fluoride treatments and molar sealants',
      'Monitoring milk teeth, jaw growth, and eruption',
    ],
    visualKey: 'svg-paediatric',
    imageAlt: 'Friendly paediatric dentistry illustration celebrating gentle care for young smiles',
  },
  {
    id: 'root-canal-treatment',
    number: '14',
    name: 'Root Canal Treatment',
    category: 'Restorative & Endodontics',
    shortDescription:
      'Comfortable endodontic care designed to relieve deep tooth infection and save your natural tooth structure.',
    overview:
      'Using modern endodontic instruments and thorough anesthesia, our root canal treatments clean infected canals gently so your natural tooth can be preserved and restored.',
    highlights: [
      'Focused on gentle pain control and patient comfort',
      'Digital X-ray guidance for accurate canal cleaning',
      'Preserves natural chewing function with protective crown',
    ],
    visualKey: 'svg-rootcanal',
    imageAlt: 'Anatomical endodontic illustration of root canal cleaning and tooth preservation',
  },
  {
    id: 'professional-teeth-cleaning',
    number: '15',
    name: 'Professional Teeth Cleaning',
    category: 'Preventive & Diagnostic',
    shortDescription:
      'Gentle ultrasonic scaling and polishing to remove plaque, tartar buildup, and surface stains for healthier gums.',
    overview:
      'Regular scaling and polishing reaches areas daily brushing misses, helping prevent gum inflammation, bleeding, and bad breath while keeping teeth smooth and fresh.',
    highlights: [
      'Ultrasonic tartar removal with gentle water cooling',
      'Stain-lifting dental polishing for a clean finish',
      'Practical brushing and gum care guidance',
    ],
    visualKey: 'svg-cleaning',
    imageAlt: 'Clinical illustration of ultrasonic dental scaling and professional teeth cleaning',
  },
  {
    id: 'teeth-reshaping',
    number: '16',
    name: 'Teeth Reshaping',
    category: 'Cosmetic & Smile Design',
    shortDescription:
      'Subtle enamel contouring to smooth uneven tooth edges, minor overlaps, and small length differences.',
    overview:
      'Also known as enameloplasty, teeth reshaping gently refines tiny enamel contours without anesthesia to create cleaner, more balanced tooth lines.',
    highlights: [
      'Quick, comfortable smoothing of uneven biting edges',
      'Often paired with dental bonding for balanced symmetry',
      'Immediate, subtle improvement in smile harmony',
    ],
    visualKey: 'svg-reshaping',
    imageAlt: 'Clinical diagram illustrating precision teeth reshaping and enamel contouring',
  },
  {
    id: 'teeth-whitening',
    number: '17',
    name: 'Teeth Whitening',
    category: 'Cosmetic & Smile Design',
    shortDescription:
      'Supervised clinical whitening treatments formulated to lift deep stains safely while protecting tooth sensitivity.',
    overview:
      'Brighten discolored enamel safely under professional supervision. We evaluate enamel health first and tailor whitening strength to minimize post-treatment sensitivity.',
    highlights: [
      'Safe, dentist-monitored shade brightening',
      'Gum barrier protection during clinical whitening',
      'Guidance on maintaining long-lasting brightness',
    ],
    visualKey: 'svg-whitening',
    imageAlt: 'Illustration showing clinical teeth whitening shade progression and enamel care',
  },
  {
    id: 'veneers-crowns',
    number: '18',
    name: 'Veneers & Crowns',
    category: 'Restorative & Endodontics',
    shortDescription:
      'Custom porcelain veneers and full-coverage zirconia or ceramic crowns for lasting tooth strength and beauty.',
    overview:
      'Crowns protect weakened or root-canal-treated teeth, while thin veneers refine front-tooth shape and color with lifelike translucency and durable margins.',
    highlights: [
      'Metal-free ceramic and high-strength zirconia options',
      'Color-matched to surrounding natural dentition',
      'Precision bite calibration for comfortable chewing',
    ],
    visualKey: 'svg-veneers',
    imageAlt: 'Anatomical dental diagram comparing custom porcelain veneer and ceramic crown layering',
  },
  {
    id: 'dental-x-rays',
    number: '19',
    name: 'Dental X-rays',
    category: 'Preventive & Diagnostic',
    shortDescription:
      'Low-radiation digital dental radiography for clear visualization of tooth roots, bone levels, and hidden decay.',
    overview:
      'Digital X-rays reveal what cannot be seen with the naked eye—helping us plan root canals, wisdom tooth extractions, and implants with clarity and low exposure.',
    highlights: [
      'Low-dose digital imaging with instant chairside review',
      'Clear visualization of roots, bone, and hidden cavities',
      'Helps explain diagnosis visually on screen',
    ],
    visualKey: 'photo-xray',
    imageSrc: CLINIC_IMAGES.dentalXrayLab,
    imageAlt: 'Modern digital dental X-ray imaging equipment and radiograph display',
  },
  {
    id: 'artificial-prosthesis',
    number: '20',
    name: 'Artificial Prosthesis (Eye, Ear, Nose, Palate etc.)',
    category: 'Surgical & Prosthetics',
    shortDescription:
      'Specialized maxillofacial prosthetic rehabilitation including ocular, auricular, nasal, and palatal obturator prostheses.',
    overview:
      'We provide compassionate maxillofacial prosthetic care to restore oral and facial structures—helping patients regain comfort in speaking, swallowing, and social confidence.',
    highlights: [
      'Custom prosthetic fabrication for eye, ear, nose, and palate',
      'Palatal obturators supporting clear speech and swallowing',
      'Sensitive, individualized fitting and follow-up care',
    ],
    visualKey: 'svg-prosthesis',
    imageAlt: 'Clinical schematic representing custom maxillofacial artificial prosthesis rehabilitation',
  },
  {
    id: 'smile-designing',
    number: '21',
    name: 'Smile Designing',
    category: 'Cosmetic & Smile Design',
    shortDescription:
      'Comprehensive smile makeovers combining proportion analysis, whitening, bonding, and veneers tailored to your face.',
    overview:
      'Smile designing brings together aesthetic diagnostics and step-by-step planning so you can preview goals and achieve a natural, balanced smile transformation.',
    highlights: [
      'Holistic evaluation of tooth shape, gum line, and lip frame',
      'Coordinated cosmetic and restorative sequence',
      'Transparent explanation of options and timelines',
    ],
    visualKey: 'svg-smiledesign',
    imageAlt: 'Digital smile designing clinical proportion grid and harmonious tooth alignment diagram',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Patient-Friendly Environment',
    description:
      'A calm, welcoming clinic atmosphere designed to help anxious adults and children feel completely at ease.',
    iconName: 'HeartHandshake' as const,
  },
  {
    title: 'Hygienic and Well-Maintained Clinic',
    description:
      'Strict instrument sterilization protocols, sanitized operatories, and spotless clinical surfaces at every visit.',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Modern Dental Techniques',
    description:
      'Updated diagnostics, digital X-ray imaging, rotary endodontics, and laser-assisted care for accurate outcomes.',
    iconName: 'Sparkles' as const,
  },
  {
    title: 'Gentle and Comfortable Treatment Approach',
    description:
      'Careful local numbing and unhurried chairside pacing focused on making procedures as comfortable as possible.',
    iconName: 'Smile' as const,
  },
  {
    title: 'Personalized Dental Care',
    description:
      'Every treatment plan is explained clearly in plain language so you can choose what suits your health and comfort.',
    iconName: 'ClipboardCheck' as const,
  },
  {
    title: 'Multiple Dental Treatment Options',
    description:
      '21 comprehensive dental and maxillofacial prosthetic services available conveniently under one roof.',
    iconName: 'Layers' as const,
  },
  {
    title: 'Professional and Friendly Team',
    description:
      'Attentive doctors and cooperative staff who listen patiently and support you from booking through recovery.',
    iconName: 'Users' as const,
  },
];

export interface PatientReview {
  name: string;
  theme: string;
  quote: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    name: 'Aaditya Zade',
    theme: 'Friendly & Professional Doctors',
    quote:
      'Very friendly and professional doctors who take time to explain the dental issue clearly before starting treatment. Felt comfortable throughout the visit.',
  },
  {
    name: 'Krutika Tembhurnikar',
    theme: 'Clean & Hygienic Clinic',
    quote:
      'Clean, well-maintained, and hygienic clinic with a calm environment. Every step of the procedure was handled gently and with great care.',
  },
  {
    name: 'Sapna Paraswani',
    theme: 'Comfortable Dental Treatments',
    quote:
      'Had a comfortable dental treatment experience. The doctors and staff make sure you feel relaxed and explain every option without rushing.',
  },
  {
    name: 'Akash T',
    theme: 'Gentle Wisdom Tooth Extraction',
    quote:
      'Was nervous about my wisdom tooth extraction, but the procedure was surprisingly gentle and smooth. Very helpful and cooperative staff.',
  },
  {
    name: 'Adesh Sathe',
    theme: 'Good Root Canal Treatment Experience',
    quote:
      'Great root canal treatment experience. Pain-free approach, clear explanation of treatment stages, and spotless clinical equipment.',
  },
  {
    name: 'Pramila Khade',
    theme: 'Clear Explanation of Treatment Options',
    quote:
      'Appreciated how clearly the treatment options were explained. Honest guidance, polite team, and a very patient-friendly clinic atmosphere.',
  },
  {
    name: 'Nikhil Kulkarni',
    theme: 'Helpful & Cooperative Staff',
    quote:
      'Consistent care from appointment booking to follow-up. Cooperative staff, clean clinic interiors, and trustworthy dental care in Sambhajinagar.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string;
  span?: 'wide' | 'tall' | 'standard';
}

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'gallery-interior',
    title: 'Modern Dental Clinic Interior',
    category: 'Treatment Suite',
    caption:
      'Sunlit treatment suite equipped with an ergonomic dental chair and calm clinical styling.',
    src: CLINIC_IMAGES.heroClinic,
    span: 'wide',
  },
  {
    id: 'gallery-reception',
    title: 'Clinic Reception Area',
    category: 'Patient Lounge',
    caption:
      'Clean, welcoming reception and waiting lounge designed for relaxed appointment check-ins.',
    src: CLINIC_IMAGES.clinicReception,
    span: 'standard',
  },
  {
    id: 'gallery-consultation',
    title: 'Dentist Consultation',
    category: 'Patient Care',
    caption:
      'One-on-one digital scan review and clear explanation of personalized treatment options.',
    src: CLINIC_IMAGES.dentistConsultation,
    span: 'standard',
  },
  {
    id: 'gallery-equipment',
    title: 'Dental Treatment Equipment',
    category: 'Clinical Precision',
    caption:
      'Sterilized precision handpieces, intraoral scanning tools, and focused operatory lighting.',
    src: CLINIC_IMAGES.operatoryEquipment,
    span: 'standard',
  },
  {
    id: 'gallery-xray',
    title: 'Digital Dental Imaging Room',
    category: 'Diagnostics',
    caption:
      'Dedicated digital X-ray diagnostics suite for clear visualization of dental and jaw health.',
    src: CLINIC_IMAGES.dentalXrayLab,
    span: 'standard',
  },
  {
    id: 'gallery-smiles',
    title: 'Healthy, Confident Smiles',
    category: 'Smile Care',
    caption:
      'Natural-looking dental results focused on lasting oral health and everyday smile confidence.',
    src: CLINIC_IMAGES.cosmeticSmile,
    span: 'wide',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday', hours: '10:00 AM – 9:00 PM', isShort: false },
  { day: 'Tuesday', hours: '10:00 AM – 9:00 PM', isShort: false },
  { day: 'Wednesday', hours: '10:00 AM – 9:00 PM', isShort: false },
  { day: 'Thursday', hours: '10:00 AM – 9:00 PM', isShort: false },
  { day: 'Friday', hours: '10:00 AM – 9:00 PM', isShort: false },
  { day: 'Saturday', hours: '10:00 AM – 9:00 PM', isShort: false },
  { day: 'Sunday', hours: '10:00 AM – 2:00 PM', isShort: true },
];

export const CLINIC_FACILITIES = [
  {
    title: 'Wheelchair-Accessible Toilet',
    detail: 'Step-free restroom access designed for senior patients and wheelchair users.',
    iconName: 'Accessibility' as const,
  },
  {
    title: 'Restroom Available',
    detail: 'Clean, well-sanitized patient restroom facilities maintained throughout clinic hours.',
    iconName: 'Bath' as const,
  },
  {
    title: 'Appointments Recommended',
    detail: 'Pre-booked slots minimize waiting time and ensure unhurried consultation.',
    iconName: 'CalendarCheck' as const,
  },
  {
    title: 'NFC Mobile Payments Accepted',
    detail: 'Convenient contactless NFC mobile payments and digital UPI/card acceptance.',
    iconName: 'SmartphoneNfc' as const,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How can I book a dental appointment?',
    answer:
      'You can submit an appointment request directly through the booking form on this website, send your preferred date and treatment on WhatsApp (919172264656), or call our clinic desk at 09172264656. Our team will contact you to confirm your exact time slot.',
  },
  {
    question: 'What dental treatments are available?',
    answer:
      'Gotoorkar Dental Clinic offers 21 comprehensive services—including dental check-ups, cleanings, fillings & sealants, root canal treatment, tooth extractions, dental implants, dentures & bridges, crowns & veneers, teeth whitening, smile designing, laser dentistry, paediatric care, digital X-rays, and custom artificial maxillofacial prostheses.',
  },
  {
    question: 'Do you provide root canal treatment?',
    answer:
      'Yes. We provide gentle root canal treatments aimed at relieving deep tooth pain and preserving your natural tooth, supported by digital dental X-rays and protective crowns where needed.',
  },
  {
    question: 'Do you provide dental implants?',
    answer:
      'Yes. We offer dental implant consultations and restorative implant solutions for single or multiple missing teeth, carefully planned using diagnostic imaging for stable, natural-feeling function.',
  },
  {
    question: 'How can I contact the clinic?',
    answer:
      'You can call us directly on 09172264656, message us on WhatsApp at 919172264656, or visit us at First Floor, 101, Aushadhi Bhawan, Besides New Gulmandi Road, Above Big Store, Gomtesh Market, Khokadpura, Chhatrapati Sambhajinagar, Maharashtra 431001.',
  },
  {
    question: 'What are the clinic opening hours?',
    answer:
      'We are open Monday through Saturday from 10:00 AM to 9:00 PM, and on Sundays from 10:00 AM to 2:00 PM.',
  },
  {
    question: "Do you provide children's dental care?",
    answer:
      'Yes. Our Paediatric Dentistry services focus on gentle, reassuring check-ups, cavity prevention, sealants, and healthy oral hygiene habits tailored for children in a friendly environment.',
  },
];
