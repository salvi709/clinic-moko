export interface SpecialityItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  rowDescription: string;
  previewBody: string;
  consultationSummary: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  dept: string;
  qual: string;
  image: string;
  alt: string;
  bio: string;
  consultationSummary: string;
}

export interface PillarItem {
  kicker: string;
  title: string;
  description: string;
}

export interface FacilitySpace {
  id: 'atrium' | 'suites' | 'diagnostics';
  title: string;
  level: string;
  shortNote: string;
  description: string;
  highlights: string[];
  aspectClassName: string;
}

export const HOSPITAL_CONTACT = {
  name: 'Veyra Hospital',
  addressLine1: '48 Mercer Square, Marylebone',
  addressLine2: 'London W1G 8PR',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=48+Mercer+Square+Marylebone+London+W1G+8PR',
  email: 'care@veyrahospital.org',
  phoneDisplay: '+44 (0) 20 7946 0192',
  phoneHref: 'tel:+442079460192',
  visitingHours: 'Daily, 08:00 – 20:00 · Outpatient Clinics Mon–Sat',
  emergencyNotice:
    'For urgent medical emergencies, please contact local emergency services directly. Care Coordination handles planned appointments and referrals.',
};

export const IMAGES = {
  heroArchitecture: {
    src: '/src/assets/images/hero_architecture_1797240619048.jpg',
    alt: 'Sunlit contemporary atrium at Veyra Hospital with warm limestone and natural timber',
  },
  heroCareDetail: {
    src: '/src/assets/images/hero_care_detail_1797240619256.jpg',
    alt: 'Veyra Hospital physician listening attentively to a patient during consultation',
  },
  facilityAtrium: {
    src: '/src/assets/images/facility_atrium_1797240620099.jpg',
    alt: 'Healing courtyard and main reception pavilion at Veyra Hospital',
  },
};

export const FACILITIES: FacilitySpace[] = [
  {
    id: 'atrium',
    title: 'The Central Courtyard & Reception Pavilion',
    level: 'Ground Level',
    shortNote: 'Daylight reception & landscaped healing garden',
    description:
      'Designed to remove the sensory strain of traditional hospital arrivals, the Ground Level pavilion welcomes patients beneath limestone colonnades opening directly onto an olive-tree garden.',
    highlights: [
      'Private check-in alcoves with unhurried reception concierge',
      'Landscaped courtyard garden visible from every waiting bay',
      'Step-free architectural access across all clinical wings',
    ],
    aspectClassName: 'aspect-[16/9]',
  },
  {
    id: 'suites',
    title: 'Private Recovery Suites',
    level: 'Upper Levels',
    shortNote: 'Quiet daylight-filtered inpatient rooms',
    description:
      'Acoustic timber panelling, soft daylight louvres, and discreet clinical infrastructure ensure inpatient recovery rooms feel restful and restorative rather than institutional.',
    highlights: [
      'Garden-facing windows with adjustable circadian daylight blinds',
      'Sound-insulated oak wall bays for undisturbed rest',
      'Dedicated space for visiting family members',
    ],
    aspectClassName: 'aspect-[4/3]',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostic Imaging Centre',
    level: 'Lower Courtyard Wing',
    shortNote: 'Warm ambient clinical suites',
    description:
      'Our diagnostic suite pairs precision non-invasive imaging with warm indirect circadian lighting and acoustic quiet so examinations feel calm from arrival to consultation.',
    highlights: [
      'Coordinated cardiac, neurological, and musculoskeletal imaging',
      'Warm ambient lighting designed to ease pre-scan anxiety',
      'Direct digital review with your consulting specialist',
    ],
    aspectClassName: 'aspect-[4/3]',
  },
];

export const SPECIALITIES: SpecialityItem[] = [
  {
    id: 'cardiology',
    title: 'Cardiology',
    subtitle: 'Preventive & Interventional Heart Care',
    icon: 'cardiology',
    rowDescription:
      'Non-invasive cardiac imaging, interventional procedures, and personalised heart health programmes.',
    previewBody:
      'Comprehensive cardiovascular diagnostics, rhythm management, and long-term preventive care led by senior cardiac specialists.',
    consultationSummary:
      'Outpatient consultations, cardiac diagnostics, and coordinated follow-up plans.',
  },
  {
    id: 'orthopaedics',
    title: 'Orthopaedics',
    subtitle: 'Mobility & Joint Reconstruction',
    icon: 'orthopedics',
    rowDescription:
      'Joint preservation, sports injury reconstruction, and integrated musculoskeletal rehabilitation.',
    previewBody:
      'Precision joint preservation, minimally invasive sports surgery, and coordinated physiotherapy tailored to restore natural movement.',
    consultationSummary:
      'Musculoskeletal assessments, surgical planning, and integrated rehabilitation.',
  },
  {
    id: 'neurology',
    title: 'Neurology',
    subtitle: 'Brain, Spine & Nervous System Care',
    icon: 'neurology',
    rowDescription:
      'Diagnostic evaluation and ongoing care for brain, spine, and peripheral nervous system conditions.',
    previewBody:
      'Thoughtful diagnostic evaluation and multidisciplinary management for migraine, movement disorders, and neuro-rehabilitation.',
    consultationSummary:
      'Neurological diagnostics, longitudinal care, and multidisciplinary support.',
  },
  {
    id: 'oncology',
    title: 'Oncology',
    subtitle: 'Multidisciplinary Cancer Care',
    icon: 'biotech',
    rowDescription:
      'Multidisciplinary tumour boards, targeted therapies, and compassionate supportive care pathways.',
    previewBody:
      'Collaborative tumour board planning, targeted medical therapies, and dedicated supportive care in calm, private surroundings.',
    consultationSummary:
      'Coordinated specialist opinions, therapy planning, and supportive care.',
  },
  {
    id: 'paediatrics',
    title: 'Paediatrics',
    subtitle: 'Family-Centred Child Health',
    icon: 'child_care',
    rowDescription:
      'Gentle, family-centred medical care from infancy through adolescence in calm surroundings.',
    previewBody:
      'Reassuring, unhurried medical care for infants, children, and adolescents, designed to put young patients and parents at ease.',
    consultationSummary:
      'Child-friendly outpatient appointments and developmental consultations.',
  },
  {
    id: 'general-medicine',
    title: 'General Medicine',
    subtitle: 'Preventive & Coordinated Primary Care',
    icon: 'stethoscope',
    rowDescription:
      'Preventive health assessments, chronic condition management, and coordinated specialist referrals.',
    previewBody:
      "Thorough health assessments, complex diagnostic workups, and seamless coordination across Veyra Hospital's specialist departments.",
    consultationSummary:
      'Comprehensive health reviews and coordinated multi-speciality referrals.',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'elena-vance',
    name: 'Dr. Elena Vance',
    dept: 'Cardiology',
    qual: 'MD, FRCP — Consultant Cardiologist',
    image: '/src/assets/images/doctor_elena_vance_1797240622198.jpg',
    alt: 'Portrait of Dr. Elena Vance, Consultant Cardiologist',
    bio: 'Dr. Vance leads non-invasive cardiac imaging and preventive cardiology at Veyra Hospital, focusing on early risk identification and clear, unhurried patient communication.',
    consultationSummary: 'Non-invasive cardiac imaging & preventive cardiology',
  },
  {
    id: 'marcus-thorne',
    name: 'Dr. Marcus Thorne',
    dept: 'Orthopaedics',
    qual: 'MBBS, MS (Orth) — Lead Orthopaedic Surgeon',
    image: '/src/assets/images/doctor_marcus_thorne_1797240621785.jpg',
    alt: 'Portrait of Dr. Marcus Thorne, Consultant Orthopaedic Surgeon',
    bio: "Dr. Thorne specialises in joint preservation and minimally invasive knee and hip reconstruction, working closely with Veyra's rehabilitation team from pre-assessment through recovery.",
    consultationSummary: 'Joint preservation & minimally invasive reconstruction',
  },
  {
    id: 'linnea-lindqvist',
    name: 'Dr. Linnea Lindqvist',
    dept: 'Neurology',
    qual: 'MD, PhD — Consultant Neurologist',
    image: '/src/assets/images/doctor_linnea_lindqvist_1797240623604.jpg',
    alt: 'Portrait of Dr. Linnea Lindqvist, Consultant Neurologist',
    bio: 'Dr. Lindqvist directs clinical neurology pathways for complex headache, sleep, and neurodegenerative conditions, combining thorough diagnostics with longitudinal support.',
    consultationSummary: 'Headache, sleep & longitudinal neurological care',
  },
];

export const PILLARS: PillarItem[] = [
  {
    kicker: '01 / Empathy',
    title: 'Patient-centred care',
    description:
      'Every treatment plan begins with listening carefully to your concerns, preferences, and daily life.',
  },
  {
    kicker: '02 / Clinical Depth',
    title: 'Experienced medical professionals',
    description:
      'Senior consultants, specialist nurses, and therapists working side by side across disciplines.',
  },
  {
    kicker: '03 / Environment',
    title: 'Modern medical facilities',
    description:
      'Contemporary diagnostic suites and restorative inpatient rooms designed for calm and privacy.',
  },
  {
    kicker: '04 / Continuity',
    title: 'Coordinated healthcare services',
    description:
      'Clear communication between your GP, diagnostic team, and specialists at every step.',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'specialities', label: 'Specialities', href: '#specialities' },
  { id: 'doctors', label: 'Doctors', href: '#doctors' },
  { id: 'facilities', label: 'Facilities', href: '#facilities' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
