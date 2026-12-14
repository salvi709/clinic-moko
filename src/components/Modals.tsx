import {
  DoctorProfile,
  FacilitySpace,
  HOSPITAL_CONTACT,
  IMAGES,
  NAV_LINKS,
} from '../data/hospitalData';
import {
  FacilityDiagnosticsPlate,
  FacilityRecoverySuitePlate,
} from './ArchitecturalPlates';
import { ResilientImage } from './ResilientImage';
import { ReusableModal } from './ReusableModal';

interface MobileNavDrawerProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
  onOpenAppointment: () => void;
  onOpenInquiry: () => void;
}

export function MobileNavDrawer({
  isOpen,
  activeSection,
  onClose,
  onOpenAppointment,
  onOpenInquiry,
}: MobileNavDrawerProps) {
  return (
    <ReusableModal
      isOpen={isOpen}
      onClose={onClose}
      variant="drawer"
      titleId="modal-drawer-title"
      title="Veyra Hospital"
      closeLabel="Close navigation menu"
    >
      <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={isActive ? 'location' : undefined}
              className={`font-body text-body-lg py-2 px-2 rounded-md transition-colors duration-150 ${
                isActive
                  ? 'bg-soft-mint/70 text-deep-teal font-medium'
                  : 'text-on-surface hover:text-accent'
              }`}
            >
              {link.label}
            </a>
          );
        })}

        <div className="pt-4 mt-2 border-t border-outline-variant flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAppointment();
            }}
            className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-4 font-label text-label-lg hover:bg-on-surface-variant transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Book an Appointment</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
            className="w-full inline-flex items-center justify-center rounded-full border border-primary text-primary px-6 py-2 font-label text-label-lg hover:bg-surface-container transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Send an Inquiry</span>
          </button>

          <div className="flex flex-col gap-1 pt-2">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Direct Care Coordination
            </span>
            <a
              href={HOSPITAL_CONTACT.phoneHref}
              className="font-title text-body-md text-deep-teal hover:text-accent tabular-nums"
            >
              {HOSPITAL_CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </nav>
    </ReusableModal>
  );
}

interface DoctorModalProps {
  doctor: DoctorProfile | null;
  onClose: () => void;
  onBookConsultation: (department: string, doctorName: string) => void;
}

export function DoctorModal({
  doctor,
  onClose,
  onBookConsultation,
}: DoctorModalProps) {
  return (
    <ReusableModal
      isOpen={Boolean(doctor)}
      onClose={onClose}
      titleId="doctor-modal-title"
      kicker={doctor?.dept}
      title={doctor?.name ?? ''}
      subtitle={doctor?.qual}
      maxWidthClass="max-w-lg"
      closeLabel="Close doctor profile"
      headerMedia={
        doctor ? (
          <div className="w-16 h-20 rounded-md overflow-hidden border border-outline-variant shrink-0 bg-soft-mint">
            <ResilientImage
              src={doctor.image}
              alt={doctor.alt}
              aspectClassName="aspect-[3/4]"
              className="w-full h-full object-cover object-top"
            />
          </div>
        ) : undefined
      }
    >
      {doctor && (
        <>
          <div className="flex flex-col gap-4 mb-6">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {doctor.bio}
            </p>
            <div className="rounded-md bg-soft-mint/60 border border-outline-variant p-4 flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-deep-teal">
                Clinical Focus
              </span>
              <p className="font-body text-body-sm text-on-surface">
                {doctor.consultationSummary}
              </p>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Conceptual portfolio profile for Veyra Hospital.
            </p>
          </div>

          <footer className="flex flex-wrap items-center justify-end gap-4 pt-4 border-t border-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-primary text-primary px-6 py-2 font-label text-label-lg hover:bg-surface-container transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Close</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const dept = doctor.dept;
                const name = doctor.name;
                onClose();
                onBookConsultation(dept, name);
              }}
              className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-lg hover:bg-on-surface-variant transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Book Consultation</span>
            </button>
          </footer>
        </>
      )}
    </ReusableModal>
  );
}

interface FacilityModalProps {
  facility: FacilitySpace | null;
  onClose: () => void;
  onOpenAppointment: () => void;
  onOpenInquiry: () => void;
}

export function FacilityModal({
  facility,
  onClose,
  onOpenAppointment,
  onOpenInquiry,
}: FacilityModalProps) {
  return (
    <ReusableModal
      isOpen={Boolean(facility)}
      onClose={onClose}
      titleId="facility-modal-title"
      kicker={facility ? `Architecture & Spaces · ${facility.level}` : undefined}
      title={facility?.title ?? ''}
      subtitle={facility?.shortNote}
      maxWidthClass="max-w-2xl"
      closeLabel="Close space details"
    >
      {facility && (
        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-lg border border-outline-variant bg-soft-mint">
            {facility.id === 'atrium' && (
              <ResilientImage
                src={IMAGES.facilityAtrium.src}
                alt={IMAGES.facilityAtrium.alt}
                aspectClassName="aspect-[16/9]"
                className="w-full h-full object-cover"
              />
            )}
            {facility.id === 'suites' && <FacilityRecoverySuitePlate />}
            {facility.id === 'diagnostics' && <FacilityDiagnosticsPlate />}
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {facility.description}
            </p>

            <div className="rounded-md bg-soft-mint/60 border border-outline-variant p-4 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-deep-teal">
                Spatial &amp; Patient Experience Highlights
              </span>
              <ul className="flex flex-col gap-1.5">
                {facility.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-body text-body-sm text-on-surface"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-deep-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_small
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-body text-body-sm text-on-surface-variant">
              Visiting &amp; Outpatient Hours: {HOSPITAL_CONTACT.visitingHours}
            </p>
          </div>

          <footer className="flex flex-wrap items-center justify-end gap-4 pt-4 border-t border-outline-variant">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInquiry();
              }}
              className="rounded-full border border-primary text-primary px-6 py-2 font-label text-label-lg hover:bg-surface-container transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Arrange a Visit Inquiry</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAppointment();
              }}
              className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-label-lg hover:bg-on-surface-variant transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Request an Appointment</span>
            </button>
          </footer>
        </div>
      )}
    </ReusableModal>
  );
}
