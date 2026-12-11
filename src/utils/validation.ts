export interface AppointmentSubmissionPayload {
  patientFullName: string;
  mobileNumber: string;
  emailAddress: string;
  speciality: string;
  preferredDoctor: string;
  preferredDate: string;
  preferredTimeSlot: string;
  reason: string;
}

export interface AppointmentSubmissionResult {
  referenceId: string;
  submittedAt: string;
  isDemo: true;
  payload: AppointmentSubmissionPayload;
}

export interface InquirySubmissionPayload {
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  inquiryType: string;
  subject: string;
  message: string;
}

export interface InquirySubmissionResult {
  referenceId: string;
  submittedAt: string;
  isDemo: true;
  payload: InquirySubmissionPayload;
}

export const APPOINTMENT_SPECIALITY_OPTIONS = [
  'Cardiology',
  'Orthopaedics',
  'Neurology',
  'Oncology',
  'Paediatrics',
  'General Medicine',
  'Other',
] as const;

export const APPOINTMENT_TIME_SLOTS = [
  '09:00 AM – 10:00 AM',
  '10:30 AM – 11:30 AM',
  '12:00 PM – 01:00 PM',
  '02:30 PM – 03:30 PM',
  '04:00 PM – 05:00 PM',
  'Flexible / First available',
] as const;

export const INQUIRY_TYPE_OPTIONS = [
  'General Information',
  'Medical Services',
  'Doctor Availability',
  'Hospital Facilities',
  'Appointment Assistance',
  'Other',
] as const;

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidMobileNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const digitsOnly = trimmed.replace(/\D/g, '');
  return /^[+\d\s().-]{7,24}$/.test(trimmed) && digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

export function isValidEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Modular submission service designed to be swapped with a real API client later.
 */
export async function submitDemoAppointmentRequest(
  payload: AppointmentSubmissionPayload
): Promise<AppointmentSubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    referenceId: `VEY-APT-${Math.floor(100000 + Math.random() * 900000)}`,
    submittedAt: new Date().toISOString(),
    isDemo: true,
    payload,
  };
}

export async function submitDemoInquiry(
  payload: InquirySubmissionPayload
): Promise<InquirySubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    referenceId: `VEY-INQ-${Math.floor(100000 + Math.random() * 900000)}`,
    submittedAt: new Date().toISOString(),
    isDemo: true,
    payload,
  };
}
