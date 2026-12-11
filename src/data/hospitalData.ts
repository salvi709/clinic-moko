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

export const HOSPITAL_CONTACT = {
  name: 'Veyra Hospital',
  addressLine1: '48 Mercer Square, Marylebone',
  addressLine2: 'London W1G 8PR',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=48+Mercer+Square+Marylebone+London+W1G+8PR',
  email: 'care@veyrahospital.org',
  phoneDisplay: '+44 (0) 20 7946 0192',
  phoneHref: 'tel:+442079460192',
  emergencyNotice:
    'For urgent medical emergencies, please contact local emergency services directly. Care Coordination handles planned appointments and referrals.',
};

export const IMAGES = {
  heroArchitecture: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDBEzOX__ifcbInFLiYbCFY1kkHUawkLuejrjVpAmrnp1g2hOS9JJK1xLSUDv1bG0_j4Rm_u1UpITmp9W3_a8aEb9HSSVQJtoMA9NN7bTX8wDnWUIE_fXz1BTdRBkf9AvDikvl93-d9YFUZMPh-CjtVbb3tMAKS2L0qrADB5IbPmGNZ2gy8ycC9W41gnhb5yD3nASNCrTzA6deerJGxvGLMKJjz2dVvCVq5NK9A-o0engSsq-OKSyfuRPH3',
    alt: 'Sunlit contemporary atrium at Veyra Hospital with warm limestone and natural timber',
  },
  heroCareDetail: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDY2d1V-T_irSo6Blg5YTHeTBR9e7xPaCdzihh9elbkXXOnfcq2sewuSCTScI6A7MbYzwz2buQ1I71Zu0zdTUVZYaE5Pu5oZm8ruMU--mg-evMXMOFK_H5Pf4pg05nUp-3reRoRSyBBGl57XyVnA46SrjG2mIrUcq7_R5cdvPUus5Io68L3IH2kvx1Q4vmvtvDiaOzMOWskEGHhMSiMx4OdY3oPkQtuaN5ukvnYXWj183VFawCduZ-yXyr8',
    alt: 'Veyra Hospital physician listening attentively to a patient during consultation',
  },
  introPhilosophy: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBHRoIi4CEAyUQcW2KnkTQvKL58WooeifayRjSC9cRQorarJyLxd9wSE-WOeq0iPbmyFpTqBgmKa15ZE9slIklzB-rdBRmNPXu8LEYUBnheOyegh5HTEx8MoZyEMfCfF3wicWdmrxbYHlFlNnkBBnHy42fARYx222vn0IjVRM4UPp9b6Hv9mu0pvoYQiKNmnXFjYdqPWFUwzLUWd5ZeiGQQFppYPirw1FVNqd-ADQ5wZ2md-VkDA8xpwx92',
    alt: 'Quiet hospital gallery corridor overlooking a courtyard garden at Veyra Hospital',
  },
  whyVeyraCare: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrALwBSGAyAgXfuXfXxVbJ49VGTBSsP3PagGZ0MOktbO1icBfeYvg3imcLcjAZYCv-mHjZGVhw0VpR4q4lM0BmYBGlz2pQ0_7jMD9Ftu4mS3VBRwHANnF-S8ugQImEzePQse1s47iyM5QB_dS9_xJadWr1I6-ZwPEhjsHtuM4e8-s7gJpi0r9gXy9-TjRj1sywiiE1Uin-WCFnt1xJxkB1tW04QiPMdDTpV1ZjVpd8ADuzowbmPvjg-SCg',
    alt: 'Two Veyra Hospital physicians consulting together in a bright corridor',
  },
  facilityAtrium: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCqmH07B2rUNe52iB25gOAsPYytaaSYVrWSwmm0hXi1OgZYrgtRML6-BXnH3tJ8AL4n6wnEE1jCkcU6rcFwSUo5PfAdyBOL-f3TJkFGgXUn6tGQvqtz7O3YE9VxxPAdBg67LhCmfLC0KEpt0QJur0EnEPgbHdAm7sz6UNAk1OJ-3NtPwP_L7FgTAYysRbtIH1N3XoeruriPrXrgpHrs09MEl_HNcl6VueyDBGtIEa1ak_AgMW6ph0IZrxo',
    alt: 'Healing courtyard and main reception pavilion at Veyra Hospital',
  },
  facilitySuite: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBq1SZQHomeTiUMeZ6H_s7z3Tn98c6AZKqcTNT2cJZ-i51BNppVC6oufrPf_5-V9ks7zuh3u0J0mBoXvYj82o4uZLXnjESAoY1EtpKFjVWTlDTCnY37LbOBGF0dc7k77PC1zYxYeM5o0NCxPbthgq4azb5Jqh-2TKVbqTmwU00_JTKMA74qK-CVZVEvl8ERp6IUG_5InR8lPCnN2mLf5-0z07VGhecXq4BSMcaeBjQC4mDLKVZtor4kbg',
    alt: 'Private inpatient recovery suite with warm oak panelling and garden views',
  },
  facilityDiagnostics: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAel9ZmX0dv4WshC_wsV1fJ14U91r6Ql7XVEBcBUxLEoxSDBIr2o5UiBSv2CH17NJGYFeARAn65NCE0PWSzymoRbdxcZ0vvNdFFJk1V-Cfl094147SRh6uTzZgHV_VhYXT0fSi90XXcZrsIBXhuDTW2Ciyx0e4PfVYEPS8GJ7ZTRPbSIB3KCeRqFFZ0kxWM_muCGfTMgtfB2xG4uD4lU03qOXzgmdy2xk1JApGo4Iv72kBUfMUp-c1PpurYlashgQ',
    alt: 'Modern diagnostic imaging suite with soft indirect lighting',
  },
};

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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDaNtSAzwrvx7K0FfrZ08rHzjaFPO8-ucdRcSFGCUK8VdOrczdbJySVGIix7p3LYI17EbESSeFAahQ_1TnAMDXApxjrfwS0fzUxFeeTcH2whMx9Y7kg1SwNL-pNQYj63qaJdoXpfR67smZZNnd8QqgNXjkLc5rVt4p1IU46E6MJpUSyNU5QQ6mVBrjMsMWSGbwJwkzC0uf9U-JufJHMwnprDCsrnzCONhdy4sVjLazbsSYV',
    alt: 'Portrait of Dr. Elena Vance, Consultant Cardiologist',
    bio: 'Dr. Vance leads non-invasive cardiac imaging and preventive cardiology at Veyra Hospital, focusing on early risk identification and clear, unhurried patient communication.',
    consultationSummary: 'Non-invasive cardiac imaging & preventive cardiology',
  },
  {
    id: 'marcus-thorne',
    name: 'Dr. Marcus Thorne',
    dept: 'Orthopaedics',
    qual: 'MBBS, MS (Orth) — Lead Orthopaedic Surgeon',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCbnfwzNy9XTy4nJFDJ-EWGKahicyZtTwocW1sdJ-maGogH5kgX7G0jy4y6rdlI6gX1C24p6fDOFvSIvgVuWwKjZnmaBiApGhN7JL08ETuc8wI83rOt_i-bhyurw1cUrGVJRIWGccq2nF-pCIAlQ6H11wPm6TKwdbVy8JNowE_gpJGdv59eKdQDRk8voB3ifS-1a6sJZZUmo2h4vH13V3s-0PQ4fL08M42exXf-kX9ITPUt',
    alt: 'Portrait of Dr. Marcus Thorne, Consultant Orthopaedic Surgeon',
    bio: "Dr. Thorne specialises in joint preservation and minimally invasive knee and hip reconstruction, working closely with Veyra's rehabilitation team from pre-assessment through recovery.",
    consultationSummary: 'Joint preservation & minimally invasive reconstruction',
  },
  {
    id: 'linnea-lindqvist',
    name: 'Dr. Linnea Lindqvist',
    dept: 'Neurology',
    qual: 'MD, PhD — Consultant Neurologist',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgu3L2t7jLEYIgy9ZFEOHYGnqeD3juqiu-3oQ_u-muytmxk4uRm8JuMBsdRH2mKVV-gsJL5syywD4yLUiycoijNmKj2DOvBDlZw4phO2TB5oXQcwfXrz-x-YlqeTEWZDGG4nch_UYPUNLzoUBmehl-pP9Dk0b5NkXv9oGyCIrA1VBT0eTO8SlGTAD7GuubDn1UbxYOyHkRlCXGTelrSJEALMQ7o0RMXxtpYegqHnL3xLDl',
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
