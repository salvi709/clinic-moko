import { FormEvent, useEffect, useState } from 'react';
import { DOCTORS, HOSPITAL_CONTACT } from '../data/hospitalData';
import {
  APPOINTMENT_SPECIALITY_OPTIONS,
  APPOINTMENT_TIME_SLOTS,
  AppointmentSubmissionPayload,
  AppointmentSubmissionResult,
  getTodayIsoDate,
  isValidEmailAddress,
  isValidMobileNumber,
  submitDemoAppointmentRequest,
} from '../utils/validation';
import { FormField, getControlClassName } from './FormField';
import { SuccessConfirmation } from './SuccessConfirmation';

interface AppointmentFormProps {
  defaultSpeciality?: string;
  defaultDoctor?: string;
  onClose: () => void;
  onSubmitHandler?: (
    payload: AppointmentSubmissionPayload
  ) => Promise<AppointmentSubmissionResult>;
}

interface AppointmentErrors {
  patientFullName?: string;
  mobileNumber?: string;
  emailAddress?: string;
  speciality?: string;
  preferredDate?: string;
}

export function AppointmentForm({
  defaultSpeciality = 'Cardiology',
  defaultDoctor = '',
  onClose,
  onSubmitHandler = submitDemoAppointmentRequest,
}: AppointmentFormProps) {
  const initialSpeciality = APPOINTMENT_SPECIALITY_OPTIONS.includes(
    defaultSpeciality as (typeof APPOINTMENT_SPECIALITY_OPTIONS)[number]
  )
    ? defaultSpeciality
    : 'Cardiology';

  const [patientFullName, setPatientFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [speciality, setSpeciality] = useState(initialSpeciality);
  const [preferredDoctor, setPreferredDoctor] = useState(defaultDoctor);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<string>(
    APPOINTMENT_TIME_SLOTS[0]
  );
  const [reason, setReason] = useState('');

  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [result, setResult] = useState<AppointmentSubmissionResult | null>(null);

  useEffect(() => {
    setSpeciality(initialSpeciality);
    setPreferredDoctor(defaultDoctor);
  }, [initialSpeciality, defaultDoctor]);

  const minDate = getTodayIsoDate();

  const validate = (): AppointmentErrors => {
    const next: AppointmentErrors = {};

    if (patientFullName.trim().length < 2) {
      next.patientFullName = 'Please enter the patient’s full name.';
    }

    if (!isValidMobileNumber(mobileNumber)) {
      next.mobileNumber =
        'Please enter a valid mobile number (7–15 digits).';
    }

    if (emailAddress.trim() && !isValidEmailAddress(emailAddress)) {
      next.emailAddress =
        'Please enter a valid email address, or leave this field blank.';
    }

    if (!speciality) {
      next.speciality = 'Please select a clinical speciality.';
    }

    if (!preferredDate) {
      next.preferredDate = 'Please choose a preferred appointment date.';
    } else if (preferredDate < minDate) {
      next.preferredDate = 'Appointment date cannot be in the past.';
    }

    return next;
  };

  const resetForm = () => {
    setPatientFullName('');
    setMobileNumber('');
    setEmailAddress('');
    setSpeciality(initialSpeciality);
    setPreferredDoctor(defaultDoctor);
    setPreferredDate('');
    setPreferredTimeSlot(APPOINTMENT_TIME_SLOTS[0]);
    setReason('');
    setErrors({});
    setSubmissionError('');
    setResult(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting || result) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmissionError('');
    setIsSubmitting(true);

    try {
      const response = await onSubmitHandler({
        patientFullName: patientFullName.trim(),
        mobileNumber: mobileNumber.trim(),
        emailAddress: emailAddress.trim(),
        speciality,
        preferredDoctor: preferredDoctor || 'No preference',
        preferredDate,
        preferredTimeSlot,
        reason: reason.trim(),
      });
      setResult(response);
    } catch {
      setSubmissionError(
        'We could not process your request right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return (
      <SuccessConfirmation
        kicker="Demo Appointment Request"
        referenceId={result.referenceId}
        message="Your appointment request has been received in this demonstration experience. This is not a confirmed medical appointment."
        disclaimer="Architecture note: This demonstration submission handler stores no clinical data and can be connected to a live scheduling API."
        details={[
          { label: 'Patient', value: result.payload.patientFullName },
          { label: 'Speciality', value: result.payload.speciality },
          { label: 'Preferred Doctor', value: result.payload.preferredDoctor },
          {
            label: 'Date & Time',
            value: `${result.payload.preferredDate} · ${result.payload.preferredTimeSlot}`,
            tabular: true,
          },
          { label: 'Mobile Number', value: result.payload.mobileNumber, tabular: true },
          ...(result.payload.emailAddress
            ? [{ label: 'Email', value: result.payload.emailAddress }]
            : []),
        ]}
        onReset={resetForm}
        resetLabel="New Appointment Request"
        onClose={onClose}
        closeLabel="Return to Page"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="appt-patient-name"
          label="Patient Full Name"
          required
          error={errors.patientFullName}
        >
          <input
            id="appt-patient-name"
            type="text"
            required
            autoComplete="name"
            aria-required="true"
            aria-invalid={Boolean(errors.patientFullName)}
            aria-describedby={
              errors.patientFullName ? 'appt-patient-name-error' : undefined
            }
            value={patientFullName}
            onChange={(e) => {
              setPatientFullName(e.target.value);
              if (errors.patientFullName) {
                setErrors((prev) => ({ ...prev, patientFullName: undefined }));
              }
            }}
            placeholder="e.g. Clara Henderson"
            className={getControlClassName(Boolean(errors.patientFullName))}
          />
        </FormField>

        <FormField
          id="appt-mobile"
          label="Mobile Number"
          required
          error={errors.mobileNumber}
        >
          <input
            id="appt-mobile"
            type="tel"
            required
            autoComplete="tel"
            aria-required="true"
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={errors.mobileNumber ? 'appt-mobile-error' : undefined}
            value={mobileNumber}
            onChange={(e) => {
              setMobileNumber(e.target.value);
              if (errors.mobileNumber) {
                setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
              }
            }}
            placeholder="+44 7700 900123"
            className={`${getControlClassName(Boolean(errors.mobileNumber))} tabular-nums`}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="appt-email"
          label="Email Address"
          optionalNote
          error={errors.emailAddress}
        >
          <input
            id="appt-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.emailAddress)}
            aria-describedby={errors.emailAddress ? 'appt-email-error' : undefined}
            value={emailAddress}
            onChange={(e) => {
              setEmailAddress(e.target.value);
              if (errors.emailAddress) {
                setErrors((prev) => ({ ...prev, emailAddress: undefined }));
              }
            }}
            placeholder="you@domain.com"
            className={getControlClassName(Boolean(errors.emailAddress))}
          />
        </FormField>

        <FormField
          id="appt-speciality"
          label="Select Speciality"
          required
          error={errors.speciality}
        >
          <select
            id="appt-speciality"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.speciality)}
            value={speciality}
            onChange={(e) => {
              setSpeciality(e.target.value);
              if (errors.speciality) {
                setErrors((prev) => ({ ...prev, speciality: undefined }));
              }
            }}
            className={getControlClassName(Boolean(errors.speciality))}
          >
            {APPOINTMENT_SPECIALITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="appt-doctor"
          label="Preferred Doctor"
          optionalNote
        >
          <select
            id="appt-doctor"
            value={preferredDoctor}
            onChange={(e) => setPreferredDoctor(e.target.value)}
            className={getControlClassName(false)}
          >
            <option value="">No preference</option>
            {DOCTORS.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name} ({doc.dept})
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="appt-date"
          label="Preferred Appointment Date"
          required
          error={errors.preferredDate}
        >
          <input
            id="appt-date"
            type="date"
            required
            min={minDate}
            aria-required="true"
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'appt-date-error' : undefined}
            value={preferredDate}
            onChange={(e) => {
              setPreferredDate(e.target.value);
              if (errors.preferredDate) {
                setErrors((prev) => ({ ...prev, preferredDate: undefined }));
              }
            }}
            className={`${getControlClassName(Boolean(errors.preferredDate))} tabular-nums`}
          />
        </FormField>
      </div>

      <FormField id="appt-time-slot" label="Preferred Time Slot">
        <select
          id="appt-time-slot"
          value={preferredTimeSlot}
          onChange={(e) => setPreferredTimeSlot(e.target.value)}
          className={getControlClassName(false)}
        >
          {APPOINTMENT_TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="appt-reason"
        label="Reason for Appointment"
        optionalNote
      >
        <textarea
          id="appt-reason"
          rows={3}
          maxLength={400}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Briefly share symptoms, referral notes, or any accessibility preferences"
          className={`${getControlClassName(false)} resize-y`}
        />
      </FormField>

      {submissionError && (
        <div
          role="alert"
          className="rounded-md bg-warm-sand/15 border border-warm-sand px-4 py-2"
        >
          <p className="font-body text-body-sm text-deep-teal">{submissionError}</p>
        </div>
      )}

      <p className="font-body text-xs text-on-surface-variant text-pretty">
        {HOSPITAL_CONTACT.emergencyNotice}
      </p>

      <footer className="flex flex-wrap items-center justify-end gap-4 pt-4 border-t border-outline-variant mt-1">
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="rounded-full border border-primary text-primary px-6 py-2 font-label text-label-lg hover:bg-surface-container transition-colors duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
        >
          <span>Cancel</span>
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-8 py-2 font-label text-label-lg hover:bg-on-surface-variant transition-colors duration-150 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap shrink-0"
        >
          {isSubmitting ? (
            <>
              <span
                className="w-4 h-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin"
                aria-hidden="true"
              />
              <span>Submitting Request...</span>
            </>
          ) : (
            <span>Request Appointment</span>
          )}
        </button>
      </footer>
    </form>
  );
}
