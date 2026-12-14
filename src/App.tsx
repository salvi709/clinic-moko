import {
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { AppointmentModal } from './components/AppointmentModal';
import {
  FacilityDiagnosticsPlate,
  FacilityRecoverySuitePlate,
  PhilosophyCourtyardPlate,
  WhyVeyraStandardPlate,
} from './components/ArchitecturalPlates';
import { BrandMark } from './components/BrandMark';
import { InquiryModal } from './components/InquiryModal';
import {
  DoctorModal,
  FacilityModal,
  MobileNavDrawer,
} from './components/Modals';
import {
  HeroEntrance,
  ImageReveal,
  RevealBlock,
  VEYRA_EASE,
} from './components/MotionPrimitives';
import { ResilientImage } from './components/ResilientImage';
import {
  DOCTORS,
  DoctorProfile,
  FACILITIES,
  FacilitySpace,
  HOSPITAL_CONTACT,
  IMAGES,
  NAV_LINKS,
  PILLARS,
  SPECIALITIES,
} from './data/hospitalData';

export default function App() {
  const [selectedSpecialityIndex, setSelectedSpecialityIndex] = useState(0);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [appointmentDept, setAppointmentDept] = useState('Cardiology');
  const [appointmentDoctor, setAppointmentDoctor] = useState('');
  const [activeDoctor, setActiveDoctor] = useState<DoctorProfile | null>(null);
  const [activeFacility, setActiveFacility] = useState<FacilitySpace | null>(
    null
  );
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const specialityButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const { scrollYProgress: pageScrollProgress } = useScroll();
  const headerProgressScale = useSpring(pageScrollProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroMediaRef,
    offset: ['start end', 'end start'],
  });
  const insetParallaxY = useTransform(heroScrollProgress, [0, 1], [10, -10]);

  const activeSpeciality =
    SPECIALITIES[selectedSpecialityIndex] ?? SPECIALITIES[0];

  const matchingLeadDoctor =
    DOCTORS.find(
      (doc) => doc.dept.toLowerCase() === activeSpeciality.title.toLowerCase()
    ) ?? null;

  const openAppointmentModal = useCallback(
    (dept?: string, doctorName = '') => {
      setIsMobileDrawerOpen(false);
      setIsInquiryOpen(false);
      setActiveDoctor(null);
      setActiveFacility(null);
      setAppointmentDept(dept ?? activeSpeciality.title);
      setAppointmentDoctor(doctorName);
      setIsAppointmentOpen(true);
    },
    [activeSpeciality.title]
  );

  const openInquiryModal = useCallback(() => {
    setIsMobileDrawerOpen(false);
    setIsAppointmentOpen(false);
    setActiveDoctor(null);
    setActiveFacility(null);
    setIsInquiryOpen(true);
  }, []);

  // Track scroll position for subtle header elevation and back-to-top button
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setIsScrolled(y > 20);
        setShowBackToTop(y > 640);
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active navigation section tracking via IntersectionObserver
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSpecialityKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % SPECIALITIES.length;
      setSelectedSpecialityIndex(next);
      specialityButtonRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (index - 1 + SPECIALITIES.length) % SPECIALITIES.length;
      setSelectedSpecialityIndex(prev);
      specialityButtonRefs.current[prev]?.focus();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="home"
        className="min-h-screen flex flex-col overflow-x-clip bg-warm-white text-on-surface"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 rounded-full bg-deep-teal text-warm-white px-6 py-2 font-label text-label-lg focus:outline-none focus:ring-2 focus:ring-warm-sand"
        >
          Skip to main content
        </a>

        {/* SECTION 01 — NAVIGATION */}
        <header
          id="site-header"
          className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 border-b ${
            isScrolled
              ? 'bg-warm-white/95 backdrop-blur-sm border-outline shadow-[0_1px_12px_rgba(18,59,64,0.06)]'
              : 'bg-warm-white border-outline-variant'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 lg:h-20 flex items-center justify-between gap-6">
            {/* Left: Wordmark */}
            <a
              href="#home"
              className="flex items-center gap-2 text-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm shrink-0"
            >
              <BrandMark size={28} variant="dark" />
              <span className="font-title text-title-md tracking-wide uppercase text-deep-teal whitespace-nowrap shrink-0">
                Veyra Hospital
              </span>
            </a>

            {/* Centre: Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-8"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative py-1 font-body text-body-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-deep-teal font-medium'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-px bg-warm-sand transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Right: CTA & Mobile Menu Toggle */}
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => openAppointmentModal()}
                className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-lg transition-colors duration-150 hover:bg-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:opacity-90 whitespace-nowrap shrink-0"
              >
                <span>Book an Appointment</span>
              </button>

              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={isMobileDrawerOpen}
                onClick={() => setIsMobileDrawerOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline text-on-surface bg-surface transition-colors duration-150 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent shrink-0"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  menu
                </span>
              </button>
            </div>
          </div>

          {/* Subtle scroll-progress hairline */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: headerProgressScale }}
              className="h-[2px] w-full bg-warm-sand origin-left opacity-70"
            />
          )}
        </header>

        <main id="main-content" className="flex-1">
          {/* SECTION 02 — HERO */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-section-sm lg:pt-16 lg:pb-section-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Editorial Column */}
              <div className="lg:col-span-5 flex flex-col items-start gap-6">
                <HeroEntrance delay={0.04}>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-px bg-warm-sand" aria-hidden="true" />
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      Multi-Speciality Healthcare
                    </span>
                  </div>
                </HeroEntrance>

                <HeroEntrance delay={0.1}>
                  <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-deep-teal text-balance">
                    Care that <em className="italic font-normal">moves you</em> forward.
                  </h1>
                </HeroEntrance>

                <HeroEntrance delay={0.16}>
                  <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                    Exceptional healthcare. A more personal approach.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.22}>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="#specialities"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-8 py-4 font-label text-label-lg transition-colors duration-150 hover:bg-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                    >
                      <span>Explore Our Care</span>
                    </a>

                    <a
                      href="#doctors"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-transparent text-primary px-8 py-4 font-label text-label-lg transition-colors duration-150 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                    >
                      <span>Meet Our Doctors</span>
                    </a>
                  </div>
                </HeroEntrance>
              </div>

              {/* Right Layered Editorial Photography */}
              <div ref={heroMediaRef} className="lg:col-span-7 relative">
                <div className="grid grid-cols-12 gap-4 items-end">
                  <div className="col-span-12 lg:col-span-10 lg:col-start-2 relative">
                    <HeroEntrance delay={0.12}>
                      <div className="overflow-hidden rounded-xl border border-outline-variant bg-soft-mint">
                        <ResilientImage
                          priority
                          src={IMAGES.heroArchitecture.src}
                          alt={IMAGES.heroArchitecture.alt}
                          aspectClassName="aspect-[4/3]"
                          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                        />
                      </div>
                    </HeroEntrance>
                  </div>

                  {/* Overlapping Human-Centred Inset */}
                  <motion.div
                    style={prefersReducedMotion ? undefined : { y: insetParallaxY }}
                    className="col-span-6 sm:col-span-5 lg:col-span-5 lg:col-start-1 -mt-12 sm:-mt-16 lg:-mt-32 relative z-10"
                  >
                    <HeroEntrance delay={0.2}>
                      <div className="overflow-hidden rounded-lg border-4 border-warm-white bg-soft-mint shadow-sm">
                        <ResilientImage
                          priority
                          src={IMAGES.heroCareDetail.src}
                          alt={IMAGES.heroCareDetail.alt}
                          aspectClassName="aspect-[3/4]"
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                        />
                      </div>
                    </HeroEntrance>
                  </motion.div>

                  {/* Restrained Editorial Caption Block */}
                  <div className="col-span-6 sm:col-span-7 lg:col-span-6 lg:col-start-7 flex flex-col gap-1 pt-4 border-t border-outline">
                    <HeroEntrance delay={0.24}>
                      <span className="font-label text-label-md uppercase text-on-surface-variant block mb-1">
                        Architectural Calm
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        Designed around natural light, acoustic quiet, and unhurried clinical conversations.
                      </p>
                    </HeroEntrance>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 03 — INTRODUCTION */}
          <section
            id="about"
            className="scroll-mt-20 border-t border-outline-variant bg-warm-white py-section-sm lg:py-section-lg"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Architectural Elevation Study */}
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <ImageReveal>
                    <div className="relative p-4 sm:p-6 bg-soft-mint rounded-xl border border-outline-variant">
                      <div className="overflow-hidden rounded-lg border border-outline-variant shadow-[0_8px_24px_rgba(18,59,64,0.06)]">
                        <PhilosophyCourtyardPlate className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]" />
                      </div>
                    </div>
                  </ImageReveal>
                </div>

                {/* Right Concise Editorial Copy */}
                <RevealBlock className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2 flex flex-col gap-6">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    Our Philosophy
                  </span>
                  <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-teal text-balance">
                    Healthcare, thoughtfully delivered.
                  </h2>
                  <div className="w-12 h-px bg-warm-sand" aria-hidden="true" />
                  <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                    At Veyra Hospital, clinical precision and human empathy belong together. Every consultation, diagnostic pathway, and recovery space is shaped to reduce anxiety and give you clarity.
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                    Our multidisciplinary teams collaborate under one roof, ensuring your care feels seamless, unhurried, and centred entirely around your wellbeing.
                  </p>
                </RevealBlock>
              </div>
            </div>
          </section>

          {/* SECTION 04 — SPECIALITIES */}
          <section
            id="specialities"
            className="scroll-mt-20 border-t border-outline-variant bg-warm-white py-section-sm lg:py-section-lg"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Anchored Header & Interactive Tonal Preview */}
                <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-8">
                  <RevealBlock className="flex flex-col gap-4">
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      Clinical Departments
                    </span>
                    <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-teal text-balance">
                      Expertise across every stage of care.
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                      Select a department to preview its clinical focus and consultation pathways.
                    </p>
                  </RevealBlock>

                  {/* Preview Card (Desktop / Tablet Prominent View) */}
                  <article
                    aria-live="polite"
                    className="hidden lg:flex bg-surface-container text-on-soft-mint rounded-lg p-8 flex-col gap-4 border border-outline min-h-[300px]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSpeciality.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: VEYRA_EASE }}
                        className="flex flex-col gap-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-md uppercase text-on-surface-variant">
                            Department Focus
                          </span>
                          <span
                            className="material-symbols-outlined text-headline-md text-deep-teal"
                            aria-hidden="true"
                          >
                            {activeSpeciality.icon}
                          </span>
                        </div>
                        <header className="flex flex-col gap-1">
                          <h3 className="font-headline text-headline-md text-deep-teal">
                            {activeSpeciality.title}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {activeSpeciality.subtitle}
                          </p>
                        </header>
                        <div className="flex flex-col gap-2">
                          <p className="font-body text-body-md text-on-surface text-pretty">
                            {activeSpeciality.previewBody}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                            {activeSpeciality.consultationSummary}
                          </p>
                        </div>

                        {matchingLeadDoctor && (
                          <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline/70">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-12 rounded-sm overflow-hidden border border-outline bg-warm-white shrink-0">
                                <ResilientImage
                                  src={matchingLeadDoctor.image}
                                  alt={matchingLeadDoctor.alt}
                                  aspectClassName="aspect-[3/4]"
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              <div className="min-w-0">
                                <span className="font-label text-label-sm uppercase text-on-surface-variant block">
                                  Lead Specialist
                                </span>
                                <span className="font-title text-body-sm font-medium text-deep-teal truncate block">
                                  {matchingLeadDoctor.name}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveDoctor(matchingLeadDoctor)}
                              className="font-label text-label-lg text-deep-teal underline underline-offset-4 hover:text-on-surface-variant transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                            >
                              View profile
                            </button>
                          </div>
                        )}

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() =>
                              openAppointmentModal(
                                activeSpeciality.title,
                                matchingLeadDoctor?.name ?? ''
                              )
                            }
                            className="inline-flex items-center gap-1 font-label text-label-lg text-deep-teal hover:text-on-surface-variant transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm whitespace-nowrap"
                          >
                            <span>Book a specialist consultation</span>
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              arrow_forward
                            </span>
                          </button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </article>
                </div>

                {/* Right Editorial Department Index */}
                <div className="lg:col-span-7 flex flex-col border-t border-outline">
                  {SPECIALITIES.map((item, idx) => {
                    const isActive = idx === selectedSpecialityIndex;
                    const itemLeadDoctor =
                      DOCTORS.find(
                        (doc) =>
                          doc.dept.toLowerCase() === item.title.toLowerCase()
                      ) ?? null;
                    return (
                      <RevealBlock
                        key={item.id}
                        delay={idx * 0.04}
                        yOffset={12}
                        className="border-b border-outline"
                      >
                        <button
                          ref={(el) => {
                            specialityButtonRefs.current[idx] = el;
                          }}
                          type="button"
                          aria-pressed={isActive}
                          aria-expanded={isActive}
                          onClick={() => setSelectedSpecialityIndex(idx)}
                          onKeyDown={(e) => handleSpecialityKeyDown(e, idx)}
                          className={`group w-full text-left py-6 flex items-center justify-between gap-6 transition-colors duration-150 px-4 -mx-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isActive ? 'bg-soft-mint/60' : 'hover:bg-soft-mint/50'
                          }`}
                        >
                          <div className="flex items-start gap-4 sm:gap-6">
                            <span
                              className="material-symbols-outlined text-title-lg text-deep-teal mt-1 shrink-0"
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                            <div className="flex flex-col gap-1">
                              <h3 className="font-headline text-headline-md text-deep-teal">
                                {item.title}
                              </h3>
                              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                                {item.rowDescription}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`material-symbols-outlined text-title-lg shrink-0 mt-1 transition-transform duration-150 group-hover:translate-x-1 ${
                              isActive
                                ? 'text-deep-teal translate-x-1'
                                : 'text-on-surface-variant'
                            }`}
                            aria-hidden="true"
                          >
                            arrow_forward
                          </span>
                        </button>

                        {/* Mobile inline department focus details right where user taps */}
                        {isActive && (
                          <div className="lg:hidden pb-6 pt-1 px-4 -mx-4 bg-soft-mint/60 flex flex-col gap-3">
                            <p className="font-body text-body-sm text-deep-teal">
                              {item.previewBody}
                            </p>
                            <div className="flex flex-wrap items-center gap-4">
                              <button
                                type="button"
                                onClick={() =>
                                  openAppointmentModal(
                                    item.title,
                                    itemLeadDoctor?.name ?? ''
                                  )
                                }
                                className="inline-flex items-center gap-1 font-label text-label-lg text-deep-teal hover:text-on-surface-variant py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                              >
                                <span>Book a specialist consultation</span>
                                <span
                                  className="material-symbols-outlined text-title-md"
                                  aria-hidden="true"
                                >
                                  arrow_forward
                                </span>
                              </button>
                              {itemLeadDoctor && (
                                <button
                                  type="button"
                                  onClick={() => setActiveDoctor(itemLeadDoctor)}
                                  className="font-label text-label-lg text-on-surface-variant underline underline-offset-4 hover:text-deep-teal py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                                >
                                  Meet {itemLeadDoctor.name}
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </RevealBlock>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 05 — WHY VEYRA */}
          <section className="bg-soft-mint py-section-sm lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Content Pillars */}
                <div className="lg:col-span-6 flex flex-col gap-8">
                  <RevealBlock className="flex flex-col gap-4">
                    <span className="font-label text-label-md uppercase text-on-surface-variant">
                      The Veyra Standard
                    </span>
                    <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-teal text-balance">
                      Care that puts people first.
                    </h2>
                  </RevealBlock>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-outline">
                    {PILLARS.map((pillar, idx) => (
                      <RevealBlock
                        key={pillar.kicker}
                        delay={idx * 0.06}
                        yOffset={14}
                        className="flex flex-col gap-2"
                      >
                        <span className="font-label text-label-md uppercase text-deep-teal">
                          {pillar.kicker}
                        </span>
                        <h3 className="font-title text-title-lg text-deep-teal">
                          {pillar.title}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {pillar.description}
                        </p>
                      </RevealBlock>
                    ))}
                  </div>
                </div>

                {/* Right Editorial Architectural Sanctuary Study */}
                <div className="lg:col-span-5 lg:col-start-8">
                  <ImageReveal>
                    <div className="overflow-hidden rounded-xl border border-outline bg-warm-white p-2">
                      <div className="overflow-hidden rounded-lg border border-outline-variant">
                        <WhyVeyraStandardPlate className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]" />
                      </div>
                    </div>
                  </ImageReveal>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 06 — FEATURED DOCTORS */}
          <section
            id="doctors"
            className="scroll-mt-20 bg-warm-white py-section-sm lg:py-section-lg"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-outline-variant mb-12">
                <div className="flex flex-col gap-4">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    Clinical Leadership
                  </span>
                  <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-teal text-balance">
                    Meet the people behind your care.
                  </h2>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant max-w-sm text-pretty">
                  Conceptual specialist profiles illustrating Veyra Hospital&apos;s multidisciplinary clinical team.
                </p>
              </RevealBlock>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-stretch">
                {DOCTORS.map((doc, idx) => (
                  <RevealBlock
                    key={doc.id}
                    delay={idx * 0.08}
                    yOffset={16}
                    className="flex"
                  >
                    <article className="flex flex-col justify-between gap-6 group w-full">
                      <div className="flex flex-col gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveDoctor(doc)}
                          aria-label={`View profile for ${doc.name}`}
                          className="overflow-hidden rounded-lg bg-soft-mint border border-outline-variant text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <ResilientImage
                            src={doc.image}
                            alt={doc.alt}
                            aspectClassName="aspect-[3/4]"
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                          />
                        </button>
                        <header className="flex flex-col gap-1 pt-1">
                          <span className="font-label text-label-md uppercase text-on-surface-variant">
                            {doc.dept}
                          </span>
                          <h3 className="font-headline text-headline-md text-deep-teal">
                            {doc.name}
                          </h3>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {doc.qual}
                          </p>
                        </header>
                      </div>
                      <footer className="pt-2 border-t border-outline-variant flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setActiveDoctor(doc)}
                          className="inline-flex items-center gap-1 font-label text-label-lg text-deep-teal hover:text-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm py-1 whitespace-nowrap"
                        >
                          <span>View profile</span>
                          <span
                            className="material-symbols-outlined text-title-md transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          >
                            arrow_forward
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openAppointmentModal(doc.dept, doc.name)}
                          className="font-label text-label-lg text-on-surface-variant hover:text-deep-teal transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm py-1 whitespace-nowrap"
                        >
                          Book
                        </button>
                      </footer>
                    </article>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 07 — FACILITIES */}
          <section
            id="facilities"
            className="scroll-mt-20 border-t border-outline-variant bg-warm-white py-section-sm lg:py-section-lg"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    Architecture &amp; Spaces
                  </span>
                  <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-deep-teal text-balance">
                    An environment designed around wellbeing.
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Natural timber, daylight-filled courtyards, and quiet clinical suites replace harsh institutional corridors with restorative calm. Select any space to inspect architectural details.
                  </p>
                </div>
              </RevealBlock>

              {/* Editorial Gallery */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Wide Hero Architecture Frame */}
                <figure className="lg:col-span-12 flex flex-col gap-2">
                  <ImageReveal>
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[0])}
                      aria-label={`Inspect ${FACILITIES[0].title}`}
                      className="group block w-full text-left overflow-hidden rounded-xl border border-outline-variant bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ResilientImage
                        src={IMAGES.facilityAtrium.src}
                        alt={IMAGES.facilityAtrium.alt}
                        aspectClassName="aspect-[16/9]"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </button>
                  </ImageReveal>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-1 border-b border-outline-variant pb-2">
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[0])}
                      className="font-title text-title-md text-deep-teal hover:text-on-surface-variant transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      {FACILITIES[0].title}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[0])}
                      className="inline-flex items-center gap-1 font-label text-label-md uppercase text-on-surface-variant hover:text-deep-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      <span>{FACILITIES[0].level} · Inspect space</span>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </figcaption>
                </figure>

                {/* Asymmetric Secondary Architectural Plates */}
                <figure className="lg:col-span-7 flex flex-col gap-2">
                  <ImageReveal delay={0.05}>
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[1])}
                      aria-label={`Inspect ${FACILITIES[1].title}`}
                      className="group block w-full text-left overflow-hidden rounded-lg border border-outline-variant bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <FacilityRecoverySuitePlate className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]" />
                    </button>
                  </ImageReveal>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[1])}
                      className="font-title text-title-md text-deep-teal hover:text-on-surface-variant transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      {FACILITIES[1].title}
                    </button>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {FACILITIES[1].shortNote}
                    </span>
                  </figcaption>
                </figure>

                <figure className="lg:col-span-5 flex flex-col gap-2">
                  <ImageReveal delay={0.12}>
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[2])}
                      aria-label={`Inspect ${FACILITIES[2].title}`}
                      className="group block w-full text-left overflow-hidden rounded-lg border border-outline-variant bg-deep-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <FacilityDiagnosticsPlate className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]" />
                    </button>
                  </ImageReveal>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveFacility(FACILITIES[2])}
                      className="font-title text-title-md text-deep-teal hover:text-on-surface-variant transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      {FACILITIES[2].title}
                    </button>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {FACILITIES[2].shortNote}
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* SECTION 08 — APPOINTMENT CTA */}
          <section
            id="contact"
            className="scroll-mt-20 bg-deep-teal text-on-deep-teal py-section-sm lg:py-section-lg"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-y border-sage/30 py-12 lg:py-16">
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-px bg-warm-sand" aria-hidden="true" />
                    <span className="font-label text-label-md uppercase text-sage">
                      Appointments &amp; Referrals
                    </span>
                  </div>
                  <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-warm-white text-balance">
                    Your next step towards better health.
                  </h2>
                  <p className="font-body text-body-lg text-soft-mint max-w-prose text-pretty">
                    Our team is here to help you find the right care.
                  </p>
                  <p className="font-body text-body-sm text-sage max-w-prose text-pretty">
                    {HOSPITAL_CONTACT.emergencyNotice}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-6">
                  <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => openAppointmentModal()}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-warm-sand text-on-warm-sand px-10 py-4 font-label text-label-lg transition-colors duration-150 hover:bg-soft-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-teal whitespace-nowrap shrink-0"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        calendar_today
                      </span>
                      <span>Request an Appointment</span>
                    </button>

                    <button
                      type="button"
                      onClick={openInquiryModal}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-sage/50 text-warm-white px-8 py-4 font-label text-label-lg transition-colors duration-150 hover:bg-warm-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-teal whitespace-nowrap shrink-0"
                    >
                      <span>Send an Inquiry</span>
                    </button>
                  </div>

                  <div className="flex flex-col lg:items-end gap-1">
                    <span className="font-body text-body-sm text-sage">
                      Direct Care Coordination · {HOSPITAL_CONTACT.visitingHours}
                    </span>
                    <a
                      href={HOSPITAL_CONTACT.phoneHref}
                      className="font-title text-title-md text-warm-white hover:text-warm-sand transition-colors duration-150 tabular-nums"
                    >
                      {HOSPITAL_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </RevealBlock>
            </div>
          </section>
        </main>

        {/* SECTION 09 — FOOTER */}
        <footer className="bg-deep-teal text-on-deep-teal pb-12">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-12 pb-12 border-b border-sage/30">
              {/* Brand Statement */}
              <div className="sm:col-span-2 md:col-span-4 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <BrandMark size={24} variant="light" />
                  <span className="font-title text-title-md tracking-wide uppercase text-warm-white">
                    Veyra Hospital
                  </span>
                </div>
                <p className="font-body text-body-sm text-soft-mint max-w-xs text-pretty">
                  A contemporary multi-speciality healthcare institution combining clinical excellence, modern facilities, and compassionate patient care.
                </p>
              </div>

              {/* Navigation Links */}
              <div className="md:col-span-2 flex flex-col gap-4">
                <span className="font-label text-label-md uppercase text-sage">
                  Navigation
                </span>
                <nav aria-label="Footer Navigation" className="flex flex-col gap-2">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="font-body text-body-sm text-warm-white hover:text-warm-sand transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Speciality Links */}
              <div className="md:col-span-3 flex flex-col gap-4">
                <span className="font-label text-label-md uppercase text-sage">
                  Specialities
                </span>
                <ul className="flex flex-col gap-2">
                  {SPECIALITIES.map((spec, idx) => (
                    <li key={spec.id}>
                      <a
                        href="#specialities"
                        onClick={() => setSelectedSpecialityIndex(idx)}
                        className="font-body text-body-sm text-warm-white hover:text-warm-sand transition-colors duration-150"
                      >
                        {spec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact & Location */}
              <div className="md:col-span-3 flex flex-col gap-4">
                <span className="font-label text-label-md uppercase text-sage">
                  Visit &amp; Contact
                </span>
                <div className="flex flex-col gap-2">
                  <a
                    href={HOSPITAL_CONTACT.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-sm text-soft-mint hover:text-warm-sand transition-colors duration-150"
                  >
                    {HOSPITAL_CONTACT.addressLine1}
                    <br />
                    {HOSPITAL_CONTACT.addressLine2}
                  </a>
                  <a
                    href={`mailto:${HOSPITAL_CONTACT.email}`}
                    className="font-body text-body-sm text-warm-white hover:text-warm-sand transition-colors duration-150"
                  >
                    {HOSPITAL_CONTACT.email}
                  </a>
                  <a
                    href={HOSPITAL_CONTACT.phoneHref}
                    className="font-body text-body-sm text-warm-white hover:text-warm-sand transition-colors duration-150 tabular-nums"
                  >
                    {HOSPITAL_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={HOSPITAL_CONTACT.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-sm text-sage hover:text-warm-white transition-colors duration-150"
                  >
                    View Map
                  </a>
                  <button
                    type="button"
                    onClick={openInquiryModal}
                    className="font-body text-body-sm text-sage hover:text-warm-white transition-colors duration-150"
                  >
                    General Inquiry
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-body text-body-sm text-sage">
                © 2026 Veyra Hospital. Fictional healthcare identity.
              </p>
              <p className="font-body text-body-sm text-sage">
                Designed and developed as a healthcare concept project by Moko Studio.
              </p>
            </div>
          </div>
        </footer>

        {/* Subtle Back to Top Control (Desktop/Tablet) */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: VEYRA_EASE }}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="hidden sm:inline-flex fixed bottom-6 right-6 z-30 items-center justify-center w-11 h-11 rounded-full bg-deep-teal text-warm-white border border-sage/40 shadow-md hover:bg-on-surface-variant transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_upward
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* MODALS & DRAWER */}
        <MobileNavDrawer
          isOpen={isMobileDrawerOpen}
          activeSection={activeSection}
          onClose={() => setIsMobileDrawerOpen(false)}
          onOpenAppointment={() => openAppointmentModal()}
          onOpenInquiry={openInquiryModal}
        />

        <AppointmentModal
          isOpen={isAppointmentOpen}
          defaultSpeciality={appointmentDept}
          defaultDoctor={appointmentDoctor}
          onClose={() => setIsAppointmentOpen(false)}
        />

        <InquiryModal
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
        />

        <DoctorModal
          doctor={activeDoctor}
          onClose={() => setActiveDoctor(null)}
          onBookConsultation={(dept, docName) =>
            openAppointmentModal(dept, docName)
          }
        />

        <FacilityModal
          facility={activeFacility}
          onClose={() => setActiveFacility(null)}
          onOpenAppointment={() => openAppointmentModal()}
          onOpenInquiry={openInquiryModal}
        />
      </div>
    </MotionConfig>
  );
}
